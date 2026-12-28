/* Builds the archive page and the problem pages from problems.js.
   You shouldn't need to edit this file. */

// Create an element: el("p", { className: "x" }, "text", child, ...)
function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
}

// Ignore capitals, accents and punctuation when searching
function simplify(text) {
    return text.toLowerCase().normalize("NFD")
        .replace(/[\u0300-\u036f'’‘]/g, "")
        .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function tagList(problem) {
    const list = el("ul", { className: "tags" });
    const add = (names, type) => (names || []).forEach(name =>
        list.append(el("li", {}, el("a", {
            className: type,
            href: "index.html?q=" + encodeURIComponent(name),
            title: "Show all problems tagged " + name
        }, name))));
    add(problem.books, "book");
    add(problem.topics, "topic");
    return list;
}

function showArchive(container) {
    const input = document.getElementById("search");
    const count = document.getElementById("count");

    const cards = PROBLEMS.map(problem => {
        const link = el("a", {
            className: "problem-link",
            href: "problem.html?id=" + encodeURIComponent(problem.id)
        }, el("h2", {}, problem.title));

        link.append(problem.image
            ? el("img", { className: "still", src: problem.image, alt: "", loading: "lazy" })
            : el("div", { className: "still" }, "No image yet"));

        if (problem.diagrams && problem.diagrams.length) {
            link.append(el("div", { className: "card-diagrams" },
                ...problem.diagrams.map(src => el("img", { src, alt: "", loading: "lazy" }))));
        }

        const node = el("article", {}, link, tagList(problem));
        container.append(node);
        const words = [problem.title, ...(problem.books || []), ...(problem.topics || [])];
        return { node, text: simplify(words.join(" ")) };
    });

    function search() {
        const words = simplify(input.value).split(" ");
        let shown = 0;
        cards.forEach(card => {
            const match = words.every(word => card.text.includes(word));
            card.node.hidden = !match;
            if (match) shown++;
        });
        count.textContent = shown
            ? shown + (shown === 1 ? " problem" : " problems")
            : "No problems match. Try a shorter word, a book title or a topic.";
        // Keep the search in the address so the back button returns to it
        const query = input.value.trim();
        history.replaceState(null, "", query ? "?q=" + encodeURIComponent(query) : location.pathname);
    }

    input.value = new URLSearchParams(location.search).get("q") || "";
    input.addEventListener("input", search);
    document.getElementById("search-form").addEventListener("submit", event => event.preventDefault());
    search();
}

function videoPlayer(problem) {
    const url = (problem.video || "").trim();
    if (!url) return [el("div", { className: "video" }, "Video coming soon")];

    const frame = src => el("iframe", {
        className: "video", src, title: problem.title,
        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
        referrerPolicy: "strict-origin-when-cross-origin"
    });
    const outside = site => el("p", { className: "video-link" },
        el("a", { href: url, target: "_blank", rel: "noopener" }, "Open the video on " + site));

    if (url.includes("drive.google.com")) {
        const id = url.match(/\/d\/([\w-]+)/) || url.match(/[?&]id=([\w-]+)/);
        const key = url.match(/[?&]resourcekey=([\w-]+)/);
        if (id) return [
            frame("https://drive.google.com/file/d/" + id[1] + "/preview" + (key ? "?resourcekey=" + key[1] : "")),
            outside("Google Drive")
        ];
    }
    const youtube = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]+)/);
    if (youtube) return [frame("https://www.youtube-nocookie.com/embed/" + youtube[1]), outside("YouTube")];

    if (/^https?:/.test(url) && !/\.(mp4|webm|mov|m4v)(\?|$)/i.test(url)) return [outside("another site")];

    return [el("video", { className: "video", src: url, poster: problem.image || "", controls: true, playsInline: true })];
}

function showProblem(container) {
    const id = new URLSearchParams(location.search).get("id");
    const problem = PROBLEMS.find(item => item.id === id);
    if (!problem) {
        container.append(el("h1", {}, "Problem not found"),
            el("p", {}, "It may have been renamed or removed. Search the archive to find it."));
        return;
    }

    document.title = problem.title + " | Martin Gardner's Archive";
    container.append(el("h1", {}, problem.title), ...videoPlayer(problem), tagList(problem));
    if (problem.description) container.append(el("p", { className: "description" }, problem.description));
    if (problem.diagrams && problem.diagrams.length) {
        container.append(el("div", { className: "diagrams" }, ...problem.diagrams.map((src, i) =>
            el("img", { src, alt: "Diagram " + (i + 1) + " for " + problem.title }))));
    }
}

const archive = document.getElementById("problems");
const page = document.getElementById("problem");

if (typeof PROBLEMS === "undefined") {
    (archive || page).append(el("p", {},
        "The problems can't be shown: problems.js has a typing mistake, usually a missing comma or quote mark."));
} else if (archive) {
    showArchive(archive);
} else {
    showProblem(page);
}

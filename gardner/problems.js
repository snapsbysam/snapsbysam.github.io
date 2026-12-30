/* ============================================================
   MARTIN GARDNER'S ARCHIVE: THE LIST OF PROBLEMS
   This is the only file you need to edit to add a problem.

   To add one, copy this block, paste it inside the [ ] below,
   and fill it in. Keep the comma after the closing }.

    {
        id: "my-problem",
        title: "My Problem",
        image: "images/my-problem.jpg",
        diagrams: ["images/my-problem-diagram.png"],
        video: "https://drive.google.com/file/d/XXXXXXXX/view?usp=sharing",
        books: ["Name of the book"],
        topics: ["Geometry", "Logic"],
        description: "A sentence or two about the problem."
    },

   id           Used in the web address. Must be different for every
                problem: lowercase letters, numbers and hyphens only.
   title        The name shown on the page.
   image        A photo or screenshot of the clip, saved in images/.
   diagrams     Any extra pictures. Use [] for none.
   video        One of:
                - a Google Drive share link
                  (set sharing to "Anyone with the link")
                - a YouTube link
                - a file in the videos folder: "videos/my-problem.mp4"
                Leave it as "" to show "Video coming soon".
   books        Tags for the book or books it comes from.
   topics       Tags for the topic or topics.
   description  Optional. Use "" for none.

   If your text contains a double quote, write it as \"
   File names must match exactly, including capital letters.
   ============================================================ */

const PROBLEMS = [

    // These three are examples. Edit or delete them.
    {
        id: "mutilated-chessboard",
        title: "The Mutilated Chessboard",
        image: "images/example-chessboard.svg",
        diagrams: [],
        video: "https://youtu.be/VK2D2UoTPow",
        books: ["My Best Mathematical and Logic Puzzles"],
        topics: ["Tiling", "Proof"],
        description: "Two opposite corners are cut from a chessboard. Can 31 dominoes cover the 62 squares that are left?"
    },
    {
        id: "cutting-the-cube",
        title: "Cutting the Cube",
        image: "images/example-cube.svg",
        diagrams: [],
        video: "https://youtu.be/_1rSm92Cars",
        books: ["First Book of Puzzles and Games"],
        topics: ["Geometry", "Proof"],
        description: "A carpenter, working with a buzz saw, wishes to cut a wooden cube, three inches on each side, into 27 one-inch cubes. He can do this easily by making six cuts through the cube, keeping the pieces together in their cube shape. Can he reduce the number of necessary cuts by rearranging the pieces after each cut?"
    },
    {
        id: "scrambled-box-tops",
        title: "Scrambled Box Tops",
        image: "images/example-boxes.svg",
        diagrams: [],
        video: "https://youtu.be/bQ0gWiuidlY",
        books: ["My Best Mathematical and Logic Puzzles"],
        topics: ["Logic"],
        description: "Three boxes hold two black marbles, two white marbles, and one of each. Every label is wrong. How few marbles must you draw to work out what is in each box?"
    },
    {
        id: "perimeter-from-tangents",
        title: "Perimeter from two Tangents",
        image: "images/two-tangents-perimeter.svg",
        diagrams: [],
        video: "https://youtu.be/pu2b0U5srHE?is=2eoQC_uZ8MapthpP",
        books: ["Mathematical Magic Show"],
        topics: ["Circles", "Geometry"],
        description: "What is the perimeter of triangle ABC?"
    },
];

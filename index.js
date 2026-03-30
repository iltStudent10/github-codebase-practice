// Small starter app for practice

const a = process.argv.slice(2);

if (a.length === 0) {
    console.log("Starter Node.js App\n Usage: node index.js <name> # show this help\n node index.js hello # print \"Hello, world!\"\n node index.js greet --name=Michaela # greet a person by name");
    process.exit(0);
}

const cmd = a[0];

if (cmd === "hello") {
    console.log("Hello, world!");
    process.exit(0);
}

if (cmd === "greet") {
    const nameArg = a.find(arg => arg.startsWith("--name="));
    const name = nameArg ? nameArg.split("=")[1] : "friend";
    console.log(`Hello, ${name}!`);
    process.exit(0);
}

if (cmd === "goodbye") {
    console.log("Goodbye, friend!");
    process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
process.exit(1);
import { yarg } from "./config/plugins/yargs.plugin";
import { ServerApp } from "./presentation/server-app";

console.clear();

// console.log(yarg.b)

(async () => {
    await main()
    // console.log("Fin del programa")
})();

async function main() {

    const { b: base, l: limit, s: showTable, n: name, d: destination } = yarg

    ServerApp.run({ base, limit, showTable, name, destination });

}
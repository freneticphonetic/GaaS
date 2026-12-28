export function compare(fixture, mode = "baseline") {
 if (!fixture || !["baseline","editorial"].includes(mode)) throw new Error("Invalid comparison");
 return {response:fixture[mode], findings:mode==="baseline"?[]:[...fixture.findings], scores:mode==="baseline"?[100,100,100]:[...fixture.scores], illustrative:true};
}

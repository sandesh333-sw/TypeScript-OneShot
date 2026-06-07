// Benefits of ts
// a. Type checker
// b. Consistency

function greets(name: string): string {
    return `Hellow ${name}`;
}

console.log(greets("hitest"));

/**
 * TSCode -> lexer -> parser -> binder ->checker -> Emmiter ->.js, .d.ts
 * 
 * lexer's work is to tokenize
 * parser creates a tree syntax
 * binder takes syntax tree and creates symbol tables, parent pointers, flow nodes
 * checker checks every function and data type : (short circut concept)
 * emmiter just generates files and strips off
 * 
 */
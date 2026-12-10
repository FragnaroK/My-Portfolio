"use strict";

console.debug = () => {
  console.log("El diablo");
};
console.info = () => {
  console.log("Cebolla");
};
console.warn = () => {
  console.log("wha happen");
};

const banner = `
                            HTML  CSS  Javascript
    ███████ ██████   █████   ██████  ███    ██  █████  ██████   ██████  ██   ██
    ██      ██   ██ ██   ██ ██       ████   ██ ██   ██ ██   ██ ██    ██ ██  ██ 
    █████   ██████  ███████ ██   ███ ██ ██  ██ ███████ ██████  ██    ██ █████  
    ██      ██   ██ ██   ██ ██    ██ ██  ██ ██ ██   ██ ██   ██ ██    ██ ██  ██ 
    ██      ██   ██ ██   ██  ██████  ██   ████ ██   ██ ██   ██  ██████  ██   ██
                                                                               
                                    (v3) 

                  Hey there! Welcome to my website's devtools.
  `;

function main() {
  console.clear();
  console.log(banner);
}

window.onload = main;

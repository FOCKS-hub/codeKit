"use strict";

var btnMenu = document.querySelector(".btn--menu");
var menu = document.querySelector(".menu");

btnMenu.addEventListener("click",toggleMenu);

function toggleMenu() {
    menu.classList.toggle("menu--open");
} 
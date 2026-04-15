const optionMenus = document.querySelectorAll(".selector-wraplist");

// Global click event listener
window.addEventListener("click", (e) => {
  try {
    optionMenus?.forEach((t) => {
      if (!t.contains(e.target)) {
        t.classList.remove("active");
      }
    });
  } catch (error) {
  }
});

// Enter key press event handler
var handleEnterKeyPress = (e) => {
  try {
    if (e.key === "Enter") {
      const t = e.target;
      if (t.classList.contains("selector-wraplist")) {
        t.classList.add("active");
      }
    }
  } catch (error) {
  }
};

// Adding keydown event listeners to elements with a tabindex attribute
document.querySelectorAll("[tabindex]").forEach((e) => {
  e?.addEventListener("keydown", handleEnterKeyPress);
});

// Dropdown menu event listeners
try{
  optionMenus?.forEach((e) => {
    const t = e.querySelector(".select-btn"),
      n = e.querySelectorAll(".select-option"),
      s = e.querySelector(".sBtn-text");
  
    t?.addEventListener("click", (b) => {
      b.stopImmediatePropagation();
      optionMenus?.forEach((t) => {
        if (t !== e) {
          t.classList.remove("active");
        }
      });
      e.classList.toggle("active");
    });
  
    n?.forEach((t) => {
      t?.addEventListener("click", (b) => {
        b.stopPropagation();
        let optionText = t.querySelector(".option-text").innerText;
        s.innerText = optionText;
        e.classList.remove("active");
      });
    });
  });
}catch(e){
  console.log(e);
}

// Focus change event handler
var handleFocusChange = (e) => {
  optionMenus?.forEach((t) => {
    if (!t.contains(e.target)) {
      t.classList.remove("active");
    }
  });
};

// Adding focusin event listener to the body
document.body.addEventListener("focusin", handleFocusChange);

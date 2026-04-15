try {

  const searchInput = document.getElementById('needhelp-search');
  const searchList = document.getElementById('nh-search-list');
  const nhseachClose = document.querySelector('.nhseach-close');
  const nhsearchBlock = document.querySelector('.nhsearchBlock');

  // Function to show the search list
  function showSearchList() {
    if (nhseachClose) {
      nhseachClose.style.display = (nhseachClose.style.display === "block") ? 'none' : 'block';
    }
    searchList?.classList.toggle('nhshow-list');
    searchList?.focus();
  }

  // Function to hide the search list
  function hideSearchList() {
    searchList?.classList.remove('nhshow-list');
    if (nhseachClose) {
      nhseachClose.style.display = 'none';
    }
  }

  // Event listener for clicking on search items
  searchList?.addEventListener('click', function (event) {
    const clickedElement = event.target;
    if (clickedElement.classList.contains('nhsearchList')) {
      searchInput.value = clickedElement.textContent.trim();
      hideSearchList();

    }
  });

  // Event listener to show the search list
  searchInput?.addEventListener('click', showSearchList);

  searchInput?.addEventListener('keyup', function (event) {
    if (event.key === 'Enter' || event.keyCode === 13) {
      showSearchList();
    }
  });

  // Event listener for the close button to hide the list and clear the input
  nhseachClose?.addEventListener('click', function () {
    hideSearchList();
    if (searchInput) {
      searchInput.value = ""; // Clear the input field
    }
  });

  // Optional: Delay hiding the search list on input focusout
  document.addEventListener('click', function (event) {
    try {
      if (!nhsearchBlock?.contains(event.target)) {
        hideSearchList();
        if (searchInput) {
          searchInput.value = "";
        }
      }
    } catch (error) {
      console.log(error)
    }
  });

  document.addEventListener('keyup', function (event) {
    if (event.key === 'Enter' || event.keyCode === 13) {
      if (!nhsearchBlock?.contains(event.target)) {
        hideSearchList();
        if (searchInput) {
          searchInput.value = ""; // Clear the input field
        }
      }
    }
});

} catch (error) {
  console.log("Warning!!");

}
  function ValidateForEmpty(id, divId, errorMessage) {
        var refTotxtBox = document.getElementById(id);
        var refTodivForError = document.getElementById(divId);

        if (refTotxtBox.value == "") {
          refTodivForError.innerText = errorMessage;
        } else {
          refTodivForError.innerText = "";
          console.log(refTotxtBox.value);
        }
      }
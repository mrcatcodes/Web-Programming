     var flag = true;
      function Toggle() {
        var refToMyDiv = document.getElementById("mydiv");

        debugger;

        if (flag) {
          refToMyDiv.className = "mobile";
          flag = false;
        } else {
          refToMyDiv.className = "desktop";
          flag = true;
        }
      }
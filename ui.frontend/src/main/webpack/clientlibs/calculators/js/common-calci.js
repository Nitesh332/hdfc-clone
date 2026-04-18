export function updateRangeColor(range, input,conditionalRender,shouldFormat) {
      try{
        const value = ((range.value - range.min) / (range.max - range.min)) * 100;
        var color = "#004B8E";
        var backgroundColor=conditionalRender?"#004B8E":"#f2f2f0";
        range.setAttribute("data-value", value);
        range.style.background = `linear-gradient(to right, ${
          color ? color : "transparent"
        } 0%, ${color ? color : "transparent"} ${value}%, ${
          backgroundColor ? backgroundColor : "transparent"
        } ${value}%, ${backgroundColor ? backgroundColor : "transparent"} 100%)`;
        var inputVal = Number(range.value);
        input.value = conditionalRender?inputVal:inputVal.toLocaleString("en-in");
        if(conditionalRender || shouldFormat)
        {
          input.value=inputVal
        }else{
            input.value=inputVal.toLocaleString("en-in");
        }
      }catch(err)
      {
          console.warn("Not Found!!");
      }
  }
  export function validateAmountInput(e,range,input,fetchCal,withTrue,shouldFormat)
  { 
    var minVal = range.getAttribute("min");
    var maxVal = range.getAttribute("max");
    if (Number(e.target.value.replaceAll(",", "")) >= maxVal) {
      input.value = maxVal;
      range.value = input.value;
      updateRangeColor(range, input,withTrue,shouldFormat);
      var inputVal = Number(e.target.value.replaceAll(",", ""));
      input.value = withTrue?inputVal:inputVal.toLocaleString("en-in")
      fetchCal();
    }
    if (/[^0-9\,]/.test(e.target.value) || /\,/.test(e.data)) {
      input.value = minVal;
      range.value = input.value;
      updateRangeColor(range, input,withTrue,shouldFormat);
      var inputVal = Number(e.target.value.replaceAll(",", ""));
      input.value = withTrue?inputVal:inputVal.toLocaleString("en-in")
      fetchCal();
    }
    if (minVal === "0" && Number(e.target.value.replaceAll(",", "")) <= minVal || Number(e.target.value.replaceAll(",", "")) < minVal ) {
      return;
    }
    const start = input.selectionStart; // Get cursor start position
    const end = input.selectionEnd; // Get cursor end position
    range.value = input.value.replaceAll(",", "");
    updateRangeColor(range, input,withTrue,shouldFormat);
    fetchCal();
    input.setSelectionRange(start, end);
  }
  export function validateRateInput(e, range,input,fetchCal,withTrue)
  {
    var minVal = range.getAttribute('min')
    input.value = input.value.replaceAll(',', '')
    if (/\.\.+|\^|\|/.test(e.target.value) || /^\.|[^0-9|^\.]/.test(e.target.value) || /^\d+\.{1}\d{1,2}\./.test(e.target.value)) {
        input.value = range.getAttribute('min')
       
        range.value=input.value;
        updateRangeColor(range,input,withTrue)
        var inputVal = Number(e.target.value.replaceAll(',', ''))
        input.value = withTrue?inputVal:inputVal.toLocaleString("en-in")
        fetchCal()
        return
    }
    if (/^\d+\.{1}\d{3}/.test(e.target.value)) {
        if (Number(e.target.value) < minVal) {
            input.value = minVal
            range.value=input.value;
            updateRangeColor(range,input,withTrue)
        }
        input.value = Math.round((Number(e.target.value) + Number.EPSILON) * 100) / 100;
        return
    }
    if (Number(e.target.value) < minVal) {
        return
    } else {
        if (/\.$/.test(e.target.value)) {
            return
        }
        if(/^\.|[^0-9^\.]|(?<=\d)\.0$/.test(e.target.value))
        {
            return;
        }
        range.value=input.value;
        updateRangeColor(range,input,withTrue);
        fetchCal()
    }
  }
  export function inputChangeEvent(e, range,input,fetchCal,withTrue)
  {
    input.value = e.target.value.replaceAll(',', '')
    if (e.target.value.length === 0 || /\.$/.test(e.target.value)) {
        input.value = range.getAttribute('min')
    }
    range.value=input.value;
    updateRangeColor(range,input,withTrue);
    var inputVal = Number(e.target.value.replaceAll(',', ''))
    input.value = withTrue?inputVal:inputVal.toLocaleString("en-in")
    fetchCal()
  }
  export function inputBlurEvent(input)
          {
            let initialValue;
            input.addEventListener("focusin", function() {
                initialValue = input.value;
                input.value = input.value.replaceAll(",", "");
            } , );
            input.addEventListener("focusout", function() {
            
                  var inputVal = Number(input.value.replaceAll(",", ""));
                  input.value = inputVal.toLocaleString("en-in");
              
          });
          }
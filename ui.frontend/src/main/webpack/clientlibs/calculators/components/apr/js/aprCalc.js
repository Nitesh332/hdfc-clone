import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs} from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function aprGetValues() {
    let principleAmountInput  = parseFloat(document.getElementById("principal-Amt").value.replace(/,/g,""));
    
    // let principleAmount  = parseFloat(document.querySelector("#principleAmountRange.slider").noUiSlider.get());
   
    let ROIAmtInput = parseFloat(document.getElementById("ROI-Amt").value)/100;
    
    let tenorAmount = parseInt(document.getElementById("tenor-Amt").value, 10);
    
    let processingCharges = parseInt(document.getElementById("processingCharge-Amt").value.replace(/,/g,""));   
    // console.log("first log",principleAmountInput, ROIAmtInput, tenorAmount, processingCharges);

    const processingInput = document.getElementById("processingCharge-Amt");
    const amountWrap = processingInput.closest(".amount_wrap");
    const errorEl = document.getElementById("errorEl");

    // Always hide ONLY custom error first
    errorEl.style.display = "none";
    amountWrap.classList.remove("out-of-bounds");

    // Guard clause
    // if (isNaN(processingCharges) || isNaN(principleAmountInput)) {
    //     return;
    // }

    // Custom rule: Processing > Principal
    if (processingCharges > principleAmountInput) {
        errorEl.style.display = "block";
        amountWrap.classList.add("out-of-bounds");
        return;

        // add a SEPARATE flag class (do NOT touch default one)
        // amountWrap.classList.add("processing-error");
    } else {
        errorEl.style.display = "none";
        amountWrap.classList.remove("out-of-bounds");
        // amountWrap.classList.remove("processing-error");
    }


    // // Update results
    // Flat interest calculation
    const flatInterest = principleAmountInput * ROIAmtInput * tenorAmount;
    // console.log("flatInterest", flatInterest);

    const roundedFlatInterest = Math.round(flatInterest);
    // Total amount paid
    const totalAmount = principleAmountInput + roundedFlatInterest + processingCharges;
    // console.log("totalAmount", totalAmount);

    // APR calculation
    const apr = ((totalAmount - principleAmountInput) / principleAmountInput) / (tenorAmount / 12);
    // console.log("apr: ", apr + "%");

    const finalAPRResult = (apr * 100).toFixed(2);
    // console.log("finalAPRResult", finalAPRResult);
    document.getElementById("aprResult").textContent = finalAPRResult;

    // console.log(principleAmountInput, tenorAmount,ROIAmtInput, processingCharges);
}
 

// Initialize specific functionalities
handleInputFocusBlur(".calc_apr .inner_form_wrap input", aprGetValues);
initializeSliders(".range_main_wrap.apr_range_wrap", ["#principal-Amt", "#tenor-Amt", "#ROI-Amt", "#processingCharge-Amt"], aprGetValues);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");


// Initial values
aprGetValues();
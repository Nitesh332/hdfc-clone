import { updateRangeColor,inputBlurEvent } from "../../calculators/js/common-calci";
export var emiResultDataLayer = {
  loanAmount: null,
  loanTenure: null,
  interestRate: null,
  emi: null,
  interestAmount: null,
  totalAmountPayable: null,
}
export var userObj;

export function initEmiCal(pushData, pageName, pageCategory, pageSubCategory, languageSelect, calculatorDataLayer, emiResultDataLayer, userObj, bindEvent) {

  var loanRange = document.getElementById('loan-amt-range')
  var loanInp = document.getElementById('loan-amt-inp')

  var tenureRange = document.getElementById('tenure-range')
  var tenureInp = document.getElementById('tenure-inp')

  var rateRange = document.getElementById('rate-range')
  var rateInp = document.getElementById('rate-inp')

  var loanResult = document.getElementById('principal-amt')
  var interestResult = document.getElementById('interest-amt')
  var totalResult = document.getElementById('total-amt')
  var emiResult = document.getElementById('monthly-emi')

  if ((document.getElementById('emi-chart') == null || document.getElementById('emi-chart') == undefined) && (document.getElementById('emi-chart-calculator') == null || document.getElementById('emi-chart-calculator') == undefined)) {
    console.warn('No pie chart');
  } else if (document.getElementById('emi-chart-calculator') != null || document.getElementById('emi-chart-calculator') != undefined) {
    var chartIdForPage = document.getElementById('emi-chart-calculator');
  }
  else {
    var chartID = document.getElementById('emi-chart').getContext("2d");
  }


  var result = emiCalculator(loanRange.value, rateRange.value, tenureRange.value)

  // try {
  //   Chart.pluginService.register({
  //     afterUpdate: function (chart) {
  //       // Draw rounded corners for first item
  //       var arc = chart.getDatasetMeta(0).data[1];
  //       arc.round = {
  //         x: (chart.chartArea.left + chart.chartArea.right) / 2,
  //         y: (chart.chartArea.top + chart.chartArea.bottom) / 2,
  //         radius: (chart.outerRadius + chart.innerRadius) / 2,
  //         thickness: (chart.outerRadius - chart.innerRadius) / 2,
  //         backgroundColor: arc._model.backgroundColor
  //       };
  //     },
  
  //     afterDraw: function (chart) {
  //       // Draw rounded corners for first item
  //       var ctx = chart.chart.ctx;
  //       var arc = chart.getDatasetMeta(0).data[1];
  //       var startAngle = Math.PI / 2 - arc._view.startAngle;
  //       var endAngle = Math.PI / 2 - arc._view.endAngle;
  //       ctx.save();
  //       ctx.translate(arc.round.x, arc.round.y);
  //       ctx.fillStyle = arc.round.backgroundColor;
  //       ctx.beginPath();
  //       ctx.arc(
  //         arc.round.radius * Math.sin(startAngle),
  //         arc.round.radius * Math.cos(startAngle),
  //         arc.round.thickness,
  //         0,
  //         2 * Math.PI
  //       );
  //       ctx.arc(
  //         arc.round.radius * Math.sin(endAngle),
  //         arc.round.radius * Math.cos(endAngle),
  //         arc.round.thickness,
  //         0,
  //         2 * Math.PI
  //       );
  //       ctx.closePath();
  //       ctx.fill();
  //       ctx.restore();
  //     },
  //   }); 
  // } catch (error) {
  //   console.warn('ChartJS Error', error);
  // }

  var config = {
    type: 'doughnut',
    animation: {
      animateScale: true,
      animateRotate: true
    },
    data: {
      labels: [],
      datasets: [{
        data: [Number(loanRange.value), Number(result.interest)],
        backgroundColor: [
          "#99B7D2",
          "#004C8F",
        ],
        borderWidth: 0,
      }]
    },
    options: {
      animation: {
        duration: 1500,
      },
      aspectRatio: 1,
      responsive: true,
      maintainAspectRatio: false,
      legend: {
        display: false
      },
      cutoutPercentage: 78,
    },
  };
  // Doughnut chart end

  // pie chart start
  function genChart(id, val1, val2) {
    var options = {
      chart: {
        type: 'pie',
        width: 230,
        backgroundColor: 'transparent',
      },
      credits: {
        enabled: false,
      },
      title: {
        text: ''
      },
      tooltip: {
        enabled: false,
      },
      plotOptions: {
        pie: {
          slicedOffset: 10,
          startAngle: -80,
          dataLabels: {
            enabled: false,
          },
        },
        series: {
          animation: false
        },
      },

      series: [
        {
          dataLabels: {
            enabled: false,
          },
          states: {
            hover: {
              enabled: false,
            }
          },
          name: 'EMI',
          data: [
            {
              name: 'Principal Amount',
              y: val1,
              color: '#99B7D2',
              sliced: true,
            },
            {
              name: 'Interest Amount',
              y: val2,
              color: '#3370A5',
            }
          ]
        }
      ],
      responsive: {
        rules: [
          {
            condition: {
              callback: function () {
                if (window.innerWidth <= 480) {
                  return true;
                } else {
                  return false
                }
              }
            },

            chartOptions: {
              chart: {
                width: 230,
                height: 230,
              },
              plotOptions: {
                pie: {
                  slicedOffset: 7
                }
              },
            }
          },
          {
            condition: {
              callback: function () {
                if (window.innerWidth > 480) {
                  return true;
                } else {
                  return false
                }
              }
            },

            chartOptions: {
              chart: {
                width: 230,
                height: 230,
              },
              plotOptions: {
                pie: {
                  slicedOffset: 10
                }
              },
            }
          },
        ]
      }
    }
    var chart = Highcharts.chart(id, options)
  }
  // Pie chart end

  function updateChart(myChart, val1, val2, finalPayable) {

    try {
      var updatedResult = [val2, val1];
      config.data.datasets[0].data = updatedResult;
      myChart.destroy();
      myChart = new Chart(chartID, config) 
      window.currentChart = myChart
    } catch (error) {
      console.warn('ChartJS Error', error);
    }
  }

  function emiCalculator(principal, rate, nper) {

    var loanamt = principal;
    var term = nper * 12;
    var interest = rate;
    var monthlyInterestRatio = (interest / 100) / 12;
    var top = Math.pow((1 + monthlyInterestRatio), term);
    var bottom = top - 1;
    var sp = top / bottom;
    var emi = Math.round(((loanamt * monthlyInterestRatio) * sp));
    var emi1 = (monthlyInterestRatio * -loanamt * Math.pow((1 + monthlyInterestRatio), term) / (1 - Math.pow((1 + monthlyInterestRatio), term))).toFixed(4);

    var interest = emi1 * term - loanamt;
    var total = Number(loanamt) + Number(interest);

    if (!emi1 || !interest || !total) return {
      principal: Math.round(loanamt),
      emi: 0,
      interest: 0,
      total: 0,
    }

    var str = 1;
    var stp = 12;
    var yr = [];
    var loanAmt = Number(loanamt);
    var detailDesc = '';
    var loanamtFinal = 0;
    var cusamtFinal = 0;
    var intpaidFinal = 0;
    var prinpaidFinal = 0;
    var closebalFinal = 0;
    var TotalIntAmt = 0;
    var TotalPayAmt = 0;
    var detailDesc = "<table><thead><tr><th>Year</th><th>Opening Balance</th><th>EMI*12</th><th>Interest paid yearly</th><th>Principal paid yearly</th><th>Closing Balance</th></thead><tbody>";

    for (var year = 1; year <= (term / 12); year++) {

      var yip = "";
      for (var mterm = str; mterm <= stp; mterm++) {

        var ip = Number(((rate * loanAmt) / 1200).toFixed(4));
        var pr = Number((emi1 - ip).toFixed(4));
        var cb = Number((loanAmt - pr).toFixed(4));
        loanAmt = cb;

        yip = Number((Number(yip) + ip).toFixed(4));
      }

      var cusamt = (emi1 * 12).toFixed(4);
      var intpaid = yip;

      var prinpaid = (cusamt - intpaid).toFixed(4);
      var closebal = (loanamt - prinpaid).toFixed(4);

      if (isNaN(loanamt)) {
        loanamtFinal = 0;
      } else {
        loanamtFinal = Math.round(loanamt).toLocaleString('en-IN');
      }

      if (isNaN(cusamt)) {
        cusamtFinal = 0;
      } else {
        cusamtFinal = Math.round(cusamt).toLocaleString('en-IN');
      }

      if (isNaN(intpaid)) {
        intpaidFinal = 0;
      } else {
        intpaidFinal = Math.round(intpaid).toLocaleString('en-IN');
      }

      if (isNaN(prinpaid)) {
        prinpaidFinal = 0;
      } else {
        prinpaidFinal = Math.round(prinpaid).toLocaleString('en-IN');
      }

      if (isNaN(closebal)) {
        closebalFinal = 0;
      } else {
        closebalFinal = Math.round(closebal).toLocaleString('en-IN');
        if (closebalFinal == '-0') {
          closebalFinal = 0;
        }
      }

      if (parseInt(intpaidFinal) > 0) {
        TotalIntAmt = parseInt(TotalIntAmt) + parseInt(intpaidFinal.replace(/,/g, ""));
      } else {
        TotalIntAmt = parseInt(TotalIntAmt) + 0;
      }
      detailDesc += "<tr><td>" + year + "</td><td>" + loanamtFinal + "</td><td>" + cusamtFinal + "</td><td>" + intpaidFinal + "</td><td>" + prinpaidFinal + "</td><td>" + closebalFinal + "</td></tr>";

      loanamt = closebal;
    }

    detailDesc += "</tbody></table>";

    return {
      principal: Math.round(principal),
      emi: Math.round(emi1),
      interest: Math.round(interest),
      total: Math.round(total),
      detailDesc
    }
  }

  function fetchCal(update) {
    var result = emiCalculator(loanRange.value, rateRange.value, tenureRange.value)
    emiResult.innerHTML = '<span class="text-super">₹</span>' + result.emi.toLocaleString('en-in')
    loanResult.innerHTML = '<span class="text-super">₹</span>' + result.principal.toLocaleString('en-in')
    interestResult.innerHTML = '<span class="text-super">₹</span>' + result.interest.toLocaleString('en-in')
    if (totalResult) totalResult.innerHTML = '<span class="text-super">₹</span>' + result.total.toLocaleString('en-in')

    emiResultDataLayer.loanAmount = loanRange.value
    emiResultDataLayer.loanTenure = tenureRange.value
    emiResultDataLayer.interestRate = rateRange.value
    emiResultDataLayer.emi = result.emi
    emiResultDataLayer.interestAmount = result.interest
    emiResultDataLayer.totalAmountPayable = result.total

    if (myChart || window.currentChart && update) {
      updateChart(myChart || window.currentChart, Number(result.interest), Number(loanRange.value), Number(result.total))
    } else if (chartIdForPage && update) {
      genChart(chartIdForPage, Number(result.principal), Number(result.interest))
    }


    var table = document.querySelector('.amortization-table .table-rte');
    if (table) table.innerHTML = result.detailDesc;
  }
  function setUpSlider(range,input)
  {
    
    updateRangeColor(range,input);
    fetchCal(true);
    range && bindEvent && range.addEventListener("input",function()
    {
      range.focus();
      updateRangeColor(range,input,false,true);
    })
    range && bindEvent && range.addEventListener("change",function()
    {
      updateRangeColor(range,input,false,false);
      fetchCal(true)
      userObj = {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
        "interestAmount": emiResultDataLayer.interestAmount,
        "totalAmountPayable": emiResultDataLayer.totalAmountPayable
      }
      calculatorDataLayer(userObj, this, 'range', pageName, pageCategory, pageSubCategory, languageSelect, 'home_loan_emi_calculator')

    })
  }
  function initSlider(range, input, chart) {
    setUpSlider(range,input)
    inputBlurEvent(input)
    input && bindEvent && input.addEventListener('input', function (e) {

        var minVal = range.getAttribute('min')
      var maxVal = range.getAttribute('max')
      if (Number(e.target.value.replaceAll(',', '')) >= maxVal) {
        input.value = maxVal
        range.value=input.value;
        updateRangeColor(range,input,false,true);
        var inputVal = Number(e.target.value.replaceAll(",",""));
        input.value = inputVal.toLocaleString('en-in')
        fetchCal(true)
      }
      if (/[^0-9\,]/.test(e.target.value) || /\,/.test(e.data)) {
        input.value = minVal
        range.value=input.value;
        updateRangeColor(range,input,false,true);
        var inputVal = Number(e.target.value.replaceAll(",",""))
        input.value = inputVal.toLocaleString('en-in')
        fetchCal(true)
      }
      if (Number(e.target.value.replaceAll(',', '')) < minVal ) {
        return
      } else {
        const start = input.selectionStart; // Get cursor start position
        const end = input.selectionEnd; // Get cursor end position
        range.value=input.value.replaceAll(",","");
        updateRangeColor(range,input,false,true);
        fetchCal(true)
        input.setSelectionRange(start, end);
      }
    })
    input && bindEvent && input.addEventListener('change', function (e) {
      input.value = e.target.value.replaceAll(',', '')
      if (e.target.value.length === 0 || /\.$/.test(e.target.value)) {
        input.value = range.getAttribute('min')
      }
      range.value=input.value;
      updateRangeColor(range,input);
      var inputVal = Number(e.target.value.replaceAll(",",""))
      input.value = inputVal.toLocaleString('en-in')
      fetchCal(true)
      userObj = {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
        "interestAmount": emiResultDataLayer.interestAmount,
        "totalAmountPayable": emiResultDataLayer.totalAmountPayable
      } 
      calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'home_loan_emi_calculator') 
    })
  }

  function initRateSlider(range, input, chart) {
    setUpSlider(range,input)
    input && bindEvent && input.addEventListener('input', function (e) {
      var minVal = range.getAttribute('min')
      input.value = input.value.replaceAll(',', '')
      if (/\.\.+|\^|\|/.test(e.target.value) || /^\.|[^0-9|^\.]/.test(e.target.value) || /^\d+\.{1}\d{1,2}\./.test(e.target.value)) {
        input.value = range.getAttribute('min')
        range.value=this.value;
        updateRangeColor(range,input);
        var inputVal = Number(e.target.value.replaceAll(",",""))
        input.value = inputVal.toLocaleString('en-in')
        fetchCal(true)
        return
      }
      if (/^\d+\.{1}\d{3}/.test(e.target.value)) {
        if (e.target.value < minVal) {
          input.value = minVal
          range.value=this.value;
          updateRangeColor(range,input);
        }
        input.value = Math.round((Number(e.target.value) + Number.EPSILON) * 100) / 100;
        return
      }
      if (Number(e.target.value.replaceAll(",","")) <= minVal) {
        return
      } else {
        if (/\.$/.test(e.target.value)) {
          return
        }
        if(/^\.|[^0-9^\.]|(?<=\d)\.0$/.test(e.target.value))
        {
            return;
        }
        range.value=this.value;
        updateRangeColor(range,input);
        fetchCal(true)
      }
    })

    input && bindEvent && input.addEventListener('change', function (e) {
      input.value = e.target.value.replaceAll(',', '')
      if (e.target.value.length === 0 || /\.$/.test(e.target.value)) {
        input.value = range.getAttribute('min')
      }
      range.value=input.value;
      updateRangeColor(range,input);
      var inputVal = Number(e.target.value.replaceAll(",",""))
      input.value = inputVal.toLocaleString('en-in')
      fetchCal(true)

      userObj = {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
        "interestAmount": emiResultDataLayer.interestAmount,
        "totalAmountPayable": emiResultDataLayer.totalAmountPayable
      }
      calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'home_loan_emi_calculator')  
    })
  }


  try {
    if (chartID) {
      var myChart = new Chart(chartID, config);
      window.currentChart = myChart
    } else {
      var myChart = '';
      window.currentChart = ''
    } 
  } catch (error) {
    console.warn('ChartJS Error', error);
  }

  initSlider(loanRange, loanInp, myChart)
  initSlider(tenureRange, tenureInp, myChart)
  initRateSlider(rateRange, rateInp, myChart)

  $(".emi-calculator .calc-apply-online").off("click")
  $(".emi-calculator .calc-apply-online").on("click", function (e) {

    fetchCal(false)

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
      "linkInfo": {
        "linkName": linkName,
        "linkType": linkType,
        "linkPosition": pageCategory + ':' + 'home_loan_emi_calculator',
        "linkhref": linkHref ? linkHref : ''
      },
      "userInfo": {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
        "interestAmount": emiResultDataLayer.interestAmount,
        "totalAmountPayable": emiResultDataLayer.totalAmountPayable
      }

    };
    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

    if ($(this).hasClass('instant-call-modal')) {
      var formName = $(this).parents('.emi-calculator').find('[name=calFormName]').val().trim().replace(/ /g, "_").toLowerCase();
      var formId = $(this).parents('.emi-calculator').find('[name=calFormId]').val().trim().replace(/ /g, "_").toLowerCase();
      eventObjData = {
        "userInfo": eventObjData.userInfo,
        "formInfo": {
          "formName": formName,
          "formId": formId
        },
      }
      localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']));
      setTimeout(() => {
        pushData("formload", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);
      }, 1000);
    }
  })

  $('.result-details-link').on('click', function () {
    setTimeout(function () {
      $('html, body').animate({
        scrollTop: $('#table-scroll').offset().top - 100
      }, 200);
    });
  })

  $(".emi.result-details-link").on("click", function (e) {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
      "linkInfo": {
        "linkName": linkName,
        "linkType": linkType,
        "linkPosition": pageCategory + ':' + 'home_loan_emi_calculator',
        "linkhref": linkHref
      },
      "userInfo": {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
        "interestAmount": emiResultDataLayer.interestAmount,
        "totalAmountPayable": emiResultDataLayer.totalAmountPayable
      },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
  });
}
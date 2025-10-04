const PLATFORMS = ["Search Engines", "Direct Click", "Bookmarks Click"];
const COLORS = ['#fe7c96', '#1bcfb4', '#198ae3'];
const HOVERCOLORS = ['rgb(231 76 60 / 83%)', 'rgb(52 152 219 / 83%)', 'rgb(46 204 113 / 83%)'];

const data = {
  labels: PLATFORMS,
  datasets: [{
    label: "Devices data",
    backgroundColor: COLORS,
    borderWidth: 0,
    hoverBackgroundColor: HOVERCOLORS,
    data: [30, 30, 40],
  }]
};

const options = {
  maintainAspectRatio: false,
  plugins: {
      title: {
        display: true,
        text: 'Traffic Sources',
        font: {
          size: 24 
        },
      },
    legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          boxWidth: 20, 
          padding: 20 ,
 
        }
      },
    tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
            return `${label}: ${percentage}%`;
          }
        }
      },
    },
  layout: {
      padding: {
        top: 20,
        left: 30,
        right: 30,
        bottom: 20
      }
    },
};

new Chart('chart', {
  type: 'doughnut',
  options: options,
  data: data
});



/* graph 2 */
$(document).ready(function() {
	var myChart = new Chart(document.getElementById('myChart'), {
		type: 'bar',
		data: {
			labels: ["January", "February", "March", "April", 'May', 'June', 'August', 'September'],
			datasets: [{
				label: "CHN",
				data: [20, 40, 15, 35, 25, 50, 30, 20],
				backgroundColor: "#b66dff",
				borderColor: 'transparent',
				borderWidth: 2.5,
				barPercentage: 0.4,
			}, {
				label: "UK",
				startAngle: 2,
				data: [70, 10, 30, 40, 25, 50, 15, 30],
				backgroundColor: "#198ae3",
				borderColor: 'transparent',
				borderWidth: 2.5,
				barPercentage: 0.4,
			}, {
				label: "USA",
				startAngle: 2,
				data: [20, 40, 20, 50, 25, 40, 25, 10],
				backgroundColor: "#fe7c96",
				borderColor: 'transparent',
				borderWidth: 2.5,
				barPercentage: 0.4,
			}]
		},
		options: {
			scales: {
				yAxes: [{
					gridLines: {},
					ticks: {
						stepSize: 15,
					},
				}],
				xAxes: [{
					gridLines: {
						display: false,
					}
				}]
			}
		}
	})
});


/* calender start */
const daysTag = document.querySelector(".days");
const currentDate = document.querySelector(".current-date");
const prevNextIcon = document.querySelectorAll(".icons span");

let currYear = new Date().getFullYear();
let currMonth = new Date().getMonth();

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const renderCalendar = () => {
    const date = new Date(currYear, currMonth, 1);
    let firstDayofMonth = date.getDay();
    let lastDateofMonth = new Date(currYear, currMonth + 1, 0).getDate();
    let lastDayofMonth = new Date(currYear, currMonth, lastDateofMonth).getDay();
    let lastDateofLastMonth = new Date(currYear, currMonth, 0).getDate();

    let liTag = "";

    for (let i = firstDayofMonth; i > 0; i--) {
        liTag += `<li class="inactive">${lastDateofLastMonth - i + 1}</li>`;
    }

    for (let i = 1; i <= lastDateofMonth; i++) {
        let isToday = i === new Date().getDate() && currMonth === new Date().getMonth() && currYear === new Date().getFullYear() ? "active" : "";
        liTag += `<li class="${isToday}">${i}</li>`;
    }

    for (let i = lastDayofMonth; i < 6; i++) {
        liTag += `<li class="inactive">${i - lastDayofMonth + 1}</li>`
    }

    currentDate.innerText = `${months[currMonth]} ${currYear}`;
    daysTag.innerHTML = liTag;
};

renderCalendar();

prevNextIcon.forEach(icon => {
    icon.addEventListener("click", () => {
        currMonth = icon.id === "prev" ? currMonth - 1 : currMonth + 1;

        if (currMonth < 0 || currMonth > 11) {
            currYear = icon.id === "prev" ? currYear - 1 : currYear + 1;
            currMonth = currMonth < 0 ? 11 : 0;
        }

        renderCalendar();
    });
});


/* map start */

mapboxgl.accessToken = 'pk.eyJ1Ijoic2d1bXRhdSIsImEiOiJjbHlvYmF3N2owZG40MmlxeTV4M3dqbzZoIn0.XfVANwEctUkwVb2vcUE7Qw';
const map = new mapboxgl.Map({
    container: 'map', // container ID
    center: [20.01, 53.58], // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 10 // starting zoom
});

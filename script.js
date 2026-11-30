function openFeature() {
    var allElems = document.querySelectorAll('.elem')
    var allFullElem = document.querySelectorAll('.fullElem')
    var backBtn = document.querySelectorAll(".fullElem .back")

    allElems.forEach(function (elem) {
        elem.addEventListener('click', function () {
            allFullElem[elem.id].style.display = "block"

        });
    });
    backBtn.forEach(function (back) {
        back.addEventListener("click", function () {
            allFullElem[back.id].style.display = "none"


        })
    })
}
openFeature();


function todoList() {
    var currentTask = [];

    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    } else {
        console.log("Task Nahi hai");
    }

    function renderTask() {

        let allTaks = document.querySelector(".viewtasks")

        let sum = "";

        currentTask.forEach(function (elem, idx) {
            sum += `
        <div class="task">
        <h4>${elem.task} <span class=${elem.imp}>imp</span></h4>
        <button id="${idx}">Mark as Completed</button>
        </div>
        `
        })
        allTaks.innerHTML = sum;

        localStorage.setItem('currentTask', JSON.stringify(currentTask));

        document.querySelectorAll(".task button").forEach(function (btn) {
            btn.addEventListener("click", function () {
                currentTask.splice(btn.id, 1)
                renderTask();
            })
        })
    }
    renderTask();

    let form = document.querySelector(".addtasks form")
    let taskInput = document.querySelector(".addtasks form .input-task")
    let taskDetailsInput = document.querySelector(".addtasks form textarea")
    let taskCheckBox = document.querySelector(".addtasks form #check")

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        currentTask.push(
            {
                task: taskInput.value,
                details: taskDetailsInput.value,
                imp: taskCheckBox.checked
            }
        );
        renderTask();

        taskInput.value = '';
        taskDetailsInput.value = '';
        taskCheckBox.checked = false;
    })

}
todoList()


function dayplanner() {
    var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}

    var dayPlanner = document.querySelector(".day-planner")

    var hours = Array.from({ length: 20 }, (_, idx) => { return `${4 + idx}:00 - ${4 + idx}:59` })

    var wholedaysum = ''

    hours.forEach(function (elem, idx) {

        var savedData = dayPlanData[idx] || ''

        wholedaysum = wholedaysum + `
                                <div class="day-planner-time">
                                    <p>${elem}</p>
                                    <input id="${idx}" type="text" placeholder="..."  value="${savedData}">
                                </div>
                                `
    })

    dayPlanner.innerHTML = wholedaysum

    document.querySelectorAll(".day-planner input").forEach(function (elem) {
        elem.addEventListener("input", function () {
            dayPlanData[elem.id] = elem.value;
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))
        })
    })
}
dayplanner()


function motivation() {
    var motivationQuote = document.querySelector('.motivation-2 h2');
    var motivationAuthor = document.querySelector('.motivation-2 h5');
    var motidate = document.querySelector(".motivation-1 .date h3")
    var motiday = document.querySelector(".motivation-1 .date h4")
    async function fetchQuote() {

        let response = await fetch("https://dummyjson.com/quotes/random");
        let data = await response.json()

        motivationQuote.innerHTML = `“${data.quote}”`
        motivationAuthor.innerHTML = `-${data.author}`

    }
    fetchQuote()

    const din = ['Sun', 'Mon', 'Tues', 'Wed', 'Thu', 'Fri', 'Sat']

    var date = new Date()
    var dayofWeekMoti = din[date.getDay()];
    var presentDateMoti = date.getDate();

    motiday.innerHTML = `${dayofWeekMoti}`
    motidate.innerHTML = `${presentDateMoti}`
    console.log(dayofWeekMoti);

}
motivation();


function pomodoro() {

    let tiemr = document.querySelector(".pomo-timer h2")
    let startBtn = document.querySelector(".start-timer")
    let pauseBtn = document.querySelector(".pause-timer")
    let resetBtn = document.querySelector(".reset-timer")
    let workBtn = document.querySelector(".work")
    let breakBtn = document.querySelector(".break")

    let tiemrInterval = null;
    let totalSeconds = 25 * 60;

    let isWorkSession = true;

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = Math.floor(totalSeconds % 60)

        tiemr.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`
    }
    function startTimer() {
        clearInterval(tiemrInterval)

        if (isWorkSession) {
            totalSeconds = 25 * 60;
            tiemrInterval = setInterval(() => {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = false;
                    clearInterval(tiemrInterval)
                    tiemr.innerHTML = `05:00`
                    workBtn.style.display = "none"
                    breakBtn.style.display = "block"
                }
            }, 1);
        } else {
            totalSeconds = 5 * 60;
            tiemrInterval = setInterval(() => {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = true;
                    clearInterval(tiemrInterval)
                    tiemr.innerHTML = `25:00`
                    workBtn.style.display = "block"
                    breakBtn.style.display = "none"

                }
            }, 10);
        }
    }
    function pauseTimer() {
        clearInterval(tiemrInterval)
    }
    function resetTimer() {
        clearInterval(tiemrInterval)
        totalSeconds = 25 * 60;
        updateTimer();
    }
    startBtn.addEventListener("click", startTimer)
    pauseBtn.addEventListener("click", pauseTimer)
    resetBtn.addEventListener("click", resetTimer)
}
pomodoro()


function dailyGoals() {
    var currentNotes = [];

    if (localStorage.getItem('currentNotes')) {
        currentNotes = JSON.parse(localStorage.getItem('currentNotes'))
    } else {
        console.log("Task Nahi hai");
    }

    function renderTask() {

        let allTaks = document.querySelector(".viewnotes")
        var backNote = document.querySelectorAll(".notesComplete")

        let sum = "";

        currentNotes.forEach(function (elem, idx) {
            sum += `
        <div class="notes">
        <button id="${idx}"><i class="ri-close-large-fill"></i></button>
            <img src="./image/de7922b3f4393a1c88f2baf920cd68b7-removebg-preview.png" alt="">
            <h1>${elem.task}</h1>
            <p>${elem.details}</p>
        </div>
        `
        })

        backNote.forEach(function (notesComplete) {
            notesComplete.addEventListener("click", function () {
                currentNotes[notesComplete.idx].style.display = "none"
            })
        })


        allTaks.innerHTML = sum;

        localStorage.setItem('currentNotes', JSON.stringify(currentNotes));

        document.querySelectorAll(".notes button").forEach(function (btn) {
            btn.addEventListener("click", function () {
                currentNotes.splice(btn.id, 1)
                renderTask();
            })
        })
    }
    renderTask();

    let form = document.querySelector(".addNotes form")
    let taskInput = document.querySelector(".addNotes form .input-task")
    let taskDetailsInput = document.querySelector(".addNotes form textarea")

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        currentNotes.push(
            {
                task: taskInput.value,
                details: taskDetailsInput.value,
            }
        );
        renderTask();

        taskInput.value = '';
        taskDetailsInput.value = '';
    })

}
dailyGoals();


function weatherFunctionality() {
    var hearderDayTime = document.querySelector(".header1 h1")
    var state = document.querySelector(".header1 h2")
    var headerDate = document.querySelector(".header1 h3");
    var headerTemp = document.querySelector(".header2 h2");
    var humidity = document.querySelector(".header2 .humidity");
    var precipitation = document.querySelector(".header2 .pre");
    var windSpeed = document.querySelector(".header2 .wind");
    var weatherCondition = document.querySelector(".header2 .weatherCondition");
    var windDir = document.querySelector(".header2 .windDir");


    const city = 'New Delhi'

    async function weatherAPIcall2() {
        var response = await fetch(`https://api.weatherapi.com/v1/current.json?key=a28b6cfc85c142039ba160903262811&q=${city}`)
        var data = await response.json();

        headerTemp.innerHTML = `${data.current.temp_c}°C`;
        humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        precipitation.innerHTML = `Precipitation: 12%`
        windSpeed.innerHTML = `Wind: ${data.current.wind_kph} km/h`
        weatherCondition.innerHTML = `${data.current.condition.text}`
        windDir.innerHTML = `Wind Direction: ${data.current.wind_dir}`
        state.innerHTML = `${data.location.name}`

    }
    weatherAPIcall2();


    function timeDate() {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'
        ];
        var date = new Date()
        var dayofWeek = days[date.getDay()];
        var hours = date.getHours();
        var minutes = date.getMinutes();
        var seconds = date.getSeconds();
        var presentDate = date.getDate();
        var month = months[date.getMonth()]
        var year = date.getFullYear()

        headerDate.innerHTML = `${presentDate} ${month}, ${year}`

        if (hours > 12) {
            hearderDayTime.innerHTML = `${dayofWeek}, ${String(hours - 12).padStart(2, 0)}:${String(minutes).padStart(2, 0)}:${String(seconds).padStart(2, 0)} PM`
        } else {
            hearderDayTime.innerHTML = `${String(hours).padStart(2, 0)}:${String(minutes).padStart(2, 0)}:${String(seconds).padStart(2, 0)} AM`
        }
        updateHeaderBackgroundAMPM(hours);

    }
    setInterval(() => {
        timeDate();
    }, 1000);


    function updateHeaderBackgroundAMPM(hours24) {
        const headerbgc = document.querySelector("header");
        if (!headerbgc) return;

        const period = hours24 >= 12 ? "PM" : "AM";
        const hour12 = hours24 % 12 || 12; // 0 -> 12 AM, 13 -> 1 PM, 12 -> 12 PM

        // Morning: 6 AM se 11 AM tak
        if (period === "AM" && hour12 >= 6 && hour12 <= 11) {
            headerbgc.style.backgroundImage =
                'url("https://images.unsplash.com/photo-1599521326474-2d84500dd895?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")';
            headerbgc.style.backgroundPosition = 'bottom'
        }
        // Afternoon: 12 PM se 3 PM tak
        else if (period === "PM" && (hour12 === 12 || (hour12 >= 1 && hour12 <= 3))) {
            headerbgc.style.backgroundImage =
                'url("https://plus.unsplash.com/premium_photo-1733317236155-b0e1a2930f37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")';
            headerbgc.style.backgroundPosition = 'top'

        }
        // Evening: 4 PM se 7 PM tak
        else if (period === "PM" && hour12 >= 4 && hour12 <= 7) {
            headerbgc.style.backgroundImage =
                'url("https://images.unsplash.com/photo-1642558251469-ba6d2fa51550?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")';
        }
        // Night: 8 PM se 5 AM tak
        else {
            headerbgc.style.backgroundImage =
                'url("https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")';
        }
    }
}
weatherFunctionality()


function changeTheme() {
    var theme = document.querySelector(".theme");
    var rootElement = document.documentElement;
    flag = 0;
    theme.addEventListener("click", function () {
        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#F5F0E6')
            rootElement.style.setProperty('--sec', ' #1E3B2F')
            rootElement.style.setProperty('--tri1', ' #C8B48A')
            rootElement.style.setProperty('--tri2', ' #7F8C6A')
            flag = 1;
        }
        else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#A0E0EF')
            rootElement.style.setProperty('--sec', ' #1B365D')
            rootElement.style.setProperty('--tri1', ' #60C1E5')
            rootElement.style.setProperty('--tri2', ' #005A9C')
            flag = 2;
        } else if (flag == 2) {

            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', ' #4E1F00')
            rootElement.style.setProperty('--tri1', ' #FEBA17')
            rootElement.style.setProperty('--tri2', ' #74512D')
            flag = 0;
        }
    })
}
changeTheme();
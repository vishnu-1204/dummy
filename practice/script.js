import courseDetails from "./courseData.js"

let courseContainer = document.querySelector('.js-container')

var outerHTML = ''

function Course(){
    courseDetails.forEach((course) => {
        const html = `
            <div>
                <img src="${course.image}" class="js-image"/>
                <p>${course.name}</p>
                <p>${course.price}</p>
            </div>
        `
        outerHTML += html
    })
    courseContainer.innerHTML = outerHTML
    console.log(outerHTML)
}

Course()
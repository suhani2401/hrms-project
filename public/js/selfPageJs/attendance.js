const page_title = document.getElementById('page-title');

page_title.innerText = 'Attendance';

// i_attendance.classList.add('active-nav-item');
// i_hotline.classList.remove('active-nav-item');
// i_dashboard.classList.remove('active-nav-item');
// i_leaves.classList.remove('active-nav-item');
// i_expense_claims.classList.remove('active-nav-item');

nav_attendance.classList.add('active-nav-item');
nav_hotline.classList.remove('active-nav-item');
nav_dashboard.classList.remove('active-nav-item');
nav_leaves.classList.remove('active-nav-item');
nav_expense_claims.classList.remove('active-nav-item');
let currentPage = 1;

// document.addEventListener("DOMContentLoaded", async () => {
//     const page_no = 1
//     const result = await getData('/emp/attendance',
//         { userId: 1, dateDuration: '01/03/2025 - 03/04/2025', currentPage: currentPage}
//     );
//     const info = result.data.currentData;

//     const table = document.getElementById('attendance-data');

//     info.forEach(ele => {
//         // console.log(ele);
//         const tr = `  <tr>
//                     <td>${ele.date}</td>
//                     <td>${ele.entryTime}</td>
//                     <td>${ele.breakTime}</td>
//                     <td>${ele.exitTime}</td>
//                     <td><div class="working-hours"><i class="fa-solid fa-circle" style="color: var(--green); font-size: 0.7em;"></i>${ele.workingTime}
//                     </div></td>
//                 </tr>`;
//         // console.log(tr);
//         table.innerHTML += tr;
//     });

//     const page = document.getElementById('today-attendance-data');

//     const pagination = `<div class="pagination">    
//                 <div class="button" onclick="document.getElementById('page_no').innerHTML = 1"><<</div>
//                 <div class="button" onclick="document.getElementById('page_no').innerHTML = ${currentPage--}"><</div>
//                 <div class="button" id="page_no">${currentPage}</div>
//                 <div class="button" onclick="document.getElementById('page_no').innerHTML = ${currentPage++}">></div>
//                 <div class="button" onclick="document.getElementById('page_no').innerHTML = ${result.data.totalPages}">>></div>
//             </div>`;
//     page.innerHTML += pagination;

//     console.log(currentPage);
        
// })


document.addEventListener("DOMContentLoaded", async () => {
    let currentPage = 1; // Initialize currentPage

    // Function to fetch and display data
    const fetchData = async (page) => {
        const result = await getData('/emp/attendance', {
            userId: 1,
            dateDuration: '01/03/2025 - 03/04/2025',
            currentPage: page
        });
        const info = result.data.currentData;

        const table = document.getElementById('attendance-data');
        // table.innerHTML = ''; // Clear previous data

        info.forEach(ele => {
            const tr = `<tr>
                        <td>${ele.date}</td>
                        <td>${ele.entryTime}</td>
                        <td>${ele.breakTime}</td>
                        <td>${ele.exitTime}</td>
                        <td><div class="working-hours"><i class="fa-solid fa-circle" style="color: var(--green); font-size: 0.7em;"></i>${ele.workingTime}</div></td>
                    </tr>`;
            table.innerHTML += tr;
        });

        // Update pagination
        updatePagination(result.data.totalPages, page);
    };

    // Function to update pagination
    const updatePagination = (totalPages, currentPage) => {
        const page = document.getElementById('today-attendance-data');
        page.innerHTML = ''; // Clear previous pagination

        const pagination = `<div class="pagination">    
                    <div class="button" onclick="changePage(1)"><<</div>
                    <div class="button" onclick="changePage(${currentPage - 1})"><</div>
                    <div class="button" id="page_no">${currentPage}</div>
                    <div class="button" onclick="changePage(${currentPage + 1})">></div>
                    <div class="button" onclick="changePage(${totalPages})">>></div>
                </div>`;
        page.innerHTML += pagination;
    };

    // Function to change page
    window.changePage = async (page) => {
        if (page < 1 || page > totalPages) return; // Prevent out of bounds
        currentPage = page; // Update currentPage
        await fetchData(currentPage); // Fetch new data
    };

    // Initial data fetch
    await fetchData(currentPage);
});

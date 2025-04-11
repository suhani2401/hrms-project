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

document.addEventListener("DOMContentLoaded", () => {
    loadAttendanceData(currentPage);

    // Add event listeners to pagination buttons after they're created
    document.addEventListener('click', (e) => {

        const target = e.target;
        if (target.classList.contains('button')) {

            const pageNoElement = document.getElementById('page_no');
            let newPage = parseInt(pageNoElement.innerHTML);

            if (target.id === '<<') {
                newPage = 1;
            } else if (target.id === '<') {
                newPage = Math.max(1, newPage - 1);
            } else if (target.id === '>') {
                newPage = newPage + 1; 
            } else if (target.id === '>>') {
                newPage = 'last';

            }

            if (newPage !== currentPage) {
                currentPage = newPage;
                loadAttendanceData(currentPage);
            }
        }
    });
});

async function loadAttendanceData(page) {
    try {

        if(page == 'last'){
            page = localStorage.getItem('totalPages')
        }

        const result = await getData('/emp/attendance', {
            dateDuration: '01/03/2025 - 03/04/2025',
            currentPage: page
        });
        
        

        const info = result.data.currentData;
        const totalPages = result.data.totalPages;
        const totalEntries = result.data.totalEntries;
        localStorage.setItem("totalPages",totalPages)

        if(page == totalPages){
            currentPage = totalPages;
        }

        const employeeStats = result.data.data;
        let employeeStatsParent = document.getElementById('attendance-emp-status-tab');

        employeeStatsParent.innerHTML = `
            <div class="days">               
                <div class="attendance-status">
                    <span class="status-name">Days</span>
                    <span class="status-count">${employeeStats.attendance}</span>
                </div>
            </div>
            <div class="late">
                <div class="attendance-status">
                    <span class="status-name">Late</span>
                    <span class="status-count">${employeeStats.late}</span>
                </div>
            </div>
            <div class="absent">
                <div class="attendance-status">
                    <span class="status-name">Absent</span>
                    <span class="status-count">${employeeStats.absent}</span>
                </div>
            </div>
            <div class="half-days">
                <div class="attendance-status"> 
                    <span class="status-name">Half Days</span>
                    <span class="status-count">${employeeStats.halfDays}</span>
                </div>
            </div>
            <div class="total-office">
                <div class="attendance-status">
                    <span class="status-name">Total Office</span>
                    <span class="status-count">${employeeStats.totalOffice}</span>
                </div>
            </div>
            <div class="total-worked">
                <div class="attendance-status">
                    <span class="status-name">Total Worked</span>
                    <span class="status-count">${employeeStats.workedHours}</span>
                </div>
            </div>
            <div class="productivity-ratio">
                <div class="attendance-status">
                    <span class="status-name">Productivity Ratio</span>
                    <span class="status-count">${employeeStats.productivityRatio}</span>
                </div>
            </div>
        `

        // Update table content
        const table = document.getElementById('attendance-data');
        // Clear existing rows except header
        while (table.rows.length > 1) {
            table.deleteRow(1);
        }
        

        info.forEach(ele => {
            const tr = document.createElement('tr');

            if(parseInt((ele.workingTime).split(' ')[0]) >= 9){
                tr.innerHTML = `
                <td>${ele.date}</td>
                <td>${ele.entryTime}</td>
                <td>${ele.breakTime}</td>
                <td>${ele.exitTime}</td>
                <td><div class="working-hours" id='workingTime'><i class="fa-solid fa-circle" style="color: var(--green); font-size: 0.7em;"></i>${ele.workingTime}</div></td>
            `;
                table.appendChild(tr);
            }
            else{
                tr.innerHTML = `
                <td>${ele.date}</td>
                <td>${ele.entryTime}</td>
                <td>${ele.breakTime}</td>
                <td>${ele.exitTime}</td>
                <td><div class="working-hours-late" id='workingTime'><i class="fa-solid fa-circle" style="color: var(--red); font-size: 0.7em;"></i>${ele.workingTime}</div></td>
            `;
                table.appendChild(tr);
            }
        });

        
        //border radius in last row
        const last_tr = table.lastElementChild;
        const first_td = last_tr.firstElementChild;
        first_td.style.borderRadius = "0 0 0 10px";

        const last_td = last_tr.lastElementChild;
        last_td.style.borderRadius = "0 0 10px 0"


        //update showing entries
        let showEntryDiv = document.querySelector('.show-entries');
        if(!showEntryDiv){
            showEntryDiv = document.createElement('div');
            showEntryDiv.className = 'show-entries';
            document.querySelector('.pagination-parent').appendChild(showEntryDiv)
        }
        showEntryDiv.innerHTML = `<span>Showing ${(currentPage*5)-4} to ${((currentPage-1)*5)+Object.keys(info).length} of ${totalEntries} entries</span>`

        //update pagination
        let paginationDiv = document.querySelector('.pagination');
        if (!paginationDiv) {
            paginationDiv = document.createElement('div');
            paginationDiv.className = 'pagination';
            document.querySelector('.pagination-parent').appendChild(paginationDiv)
        }

        paginationDiv.innerHTML = `
            <button class="button" id='<<'><<</button>
            <button class="button" id='<'><</button>
            <div class="button" id="page_no">${currentPage}</div>
            <button class="button" id='>'>></button>
            <button class="button" id='>>'>>></button>
        `;
        
        // Disable buttons if at first or last page
        document.getElementById('<<').style.pointerEvents = currentPage === 1 ? 'none' : 'auto';
        document.getElementById('<').style.pointerEvents = currentPage === 1 ? 'none' : 'auto';
        document.getElementById('>').style.pointerEvents = currentPage === totalPages ? 'none' : 'auto';
        document.getElementById('>>').style.pointerEvents = currentPage === totalPages ? 'none' : 'auto';
        

    } catch (error) {
        console.error('Error loading attendance data:', error);
    }
}

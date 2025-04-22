const e = require("express");
const con = require("../../config/db");
const { sendResponse } = require("../../helper/sendResponse");

exports.teams = async (req, res) => {
    try {
        const query1 = `select team_id,name, team_name, DATE_FORMAT(start_date, '%d/%m/%Y') as start_date, no_of_members from team_lead where end_date is null`

        const [teamData] = await con.query(query1)
        // res.json({teamData})
        if (teamData.length == 0) {
            return sendResponse(res, 200, "No Record Found")
        }
        sendResponse(res, 200, "team data fetched successfully", teamData)
    }
    catch (error) {
        sendResponse(res, 500, "error in fetching team data", error)
    }
}

exports.newTeam = async (req, res) => {
    try {
        const data = req.body;
        // console.log(data.members_name[0])

        console.log("hello")
        console.log(data);
        console.log(data.member_name.length);

        const count = (typeof (data.member_name) == 'string') ? 1 : parseInt(data.member_name.length) + 1;

        const query1 = `insert into team_lead(emp_id, name, team_name, no_of_members) values(?,?,?,?)`
        const values = [data.emp_id, data.name, data.team_name, count]

        const [result] = await con.query(query1, values)
        // console.log(result);

        const team_id = result.insertId
        // console.log(query1);

        const members = parseInt(data.member_name.length)
        console.log(typeof (data.member_name));


        // console.log(data.members_name)
        console.log(team_id)

        if (typeof (data.member_name) == 'object') {
            for (let i = 0; i < data.member_emp_id.length; i++) {
                console.log("hello again")
                const query2 = `insert into team_member(team_id, emp_id, name, role) values(?,?,?,?)`

                const values2 = [team_id, data.member_emp_id[i], data.member_name[i], data.role[i]]
                // console.log('values2',values2);

                await con.query(query2, values2);

                const query4 = `update employee_bd set team_leader_name = '${data.name}' where emp_id = '${data.member_emp_id[i]}'`
                await con.query(query4)
                console.log("hello");

                // const query5 = `update team_lead set no_of_members = ${data.member_emp_id.length} where team_id = ${team_id}`
                // await con.query(query5);

            }
        }

        else {
            // console.log('heloooo');
            const query3 = `insert into team_member(team_id, emp_id, name, role) values(?,?,?,?)`
            const values3 = [team_id, data.member_emp_id, data.member_name, data.role]

            await con.query(query3, values3);
            console.log("data inserted into team table...");

            // const query5 = `update team_lead set no_of_members = 1 where team_id = ${team_id}`
            // await con.query(query5);
        }



        // res.send("done....")
        sendResponse(res, 200, "team created successfully")
    }
    catch (error) {
        sendResponse(res, 500, "error in creating team", error)
        console.log(error);

    }


}

exports.endTeam = async (req, res) => {

    try {
        console.log("gekJHXDg");

        const team_id = parseInt(req.body.team_id);
        console.log(team_id);


        const query1 = `delete  from team_lead  where team_id = ${team_id}`
        await con.query(query1)

        // res.send("done...")
        sendResponse(res, 200, "team ended successfully")
    }
    catch (error) {
        sendResponse(res, 500, "error in ending team", error)
    }
}

exports.search_by_teamName = async (req, res) => {
    try {

        const { teamName } = req.body;

        const query1 = `select name, team_name, DATE_FORMAT(start_date, '%d/%m/%Y') as start_date, no_of_members from team_lead where end_date is null and team_name like '%${teamName}%'`;
        const [teamData] = await con.query(query1);
        console.log(query1);
        if (teamData.length == 0) {
            return sendResponse(res, 200, "No Record Found")
        }

        sendResponse(res, 200, "data of search by name is fetched successfully", teamData)

    }
    catch (error) {
        sendResponse(res, 500, "error in searching data", error)
    }
}

exports.fetch_team_member = async (req, res) => {
    try {
        const team_name = req.body.data
        console.log('team_name', team_name);

        const query2 = `select team_id from team_lead where team_name = '${team_name}' `
        const [team_id] = await con.query(query2)
        console.log('team_id', team_id[0].team_id);

        const query1 = `select * from team_member where team_id = ${team_id[0].team_id}`
        const [teamData] = await con.query(query1);


        sendResponse(res, 200, "team data fetched successfully", teamData)
    }
    catch (error) {
        console.log(error)
        sendResponse(res, 500, "error in fetching team data", error)
    }
}

exports.getTeamData = async (req, res) => {
    try {
        console.log(req.body);

        const team_id = req.body.data;
        // console.log('team_name', team_name);

        const query2 = `select * from team_lead where team_id = '${team_id}' `
        const [lead_details] = await con.query(query2)
        // console.log('team_id', team_id[0].team_id);

        const query1 = `select * from team_member where team_id = ${team_id}`
        const [teamData] = await con.query(query1);
        console.log(teamData, lead_details)

        sendResponse(res, 200, "team data fetched successfully", { teamData, lead_details })
    }
    catch (error) {
        console.log(error)
        sendResponse(res, 500, "error in fetching team data", error)
    }
}


exports.EditTeam = async (req, res) => {
    try {
        const data = req.body;
        const team_id_end = req.body.team_id;
        // console.log(data.members_name[0])
        const queryEndTeam = `delete from team_lead where team_id = ${team_id_end}`;

        const [endTeam] = await con.query(queryEndTeam)
        console.log(endTeam);



        // console.log("hello")
        // console.log(data);
        // console.log(data.member_name.length);

        const count = (typeof (data.member_name) == 'string') ? 1 : parseInt(data.member_name.length) + 1;

        const query1 = `insert into team_lead(emp_id, name, team_name, no_of_members) values(?,?,?,?) `
        const values = [data.emp_id, data.name, data.team_name, count]

        const [result] = await con.query(query1, values)
        // console.log(result);

        const team_id = result.insertId
        // console.log(query1);

        const members = parseInt(data.member_name.length)
        console.log(members);

        console.log(typeof (data.member_name));


        // console.log(data.members_name)
        console.log(team_id)

        if (typeof (data.member_name) == 'object') {
            for (let i = 0; i < data.member_emp_id.length; i++) {
                console.log("hello again")
                const query2 = `insert into team_member(team_id, emp_id, name, role) values(?,?,?,?)`

                const values2 = [team_id, data.member_emp_id[i], data.member_name[i], data.role[i]]
                // console.log('values2',values2);

                await con.query(query2, values2);
                // console.log(qu);


                const query4 = `update employee_bd set team_leader_name = '${data.name}' where emp_id = '${data.member_emp_id[i]}'`
                // await con.query(query4)
                console.log("hello");

                // const query5 = `update team_lead set no_of_members = ${data.member_emp_id.length} where team_id = ${team_id}`
                // await con.query(query5);

            }
        }

        else {
            // console.log('heloooo');
            const query3 = `insert into team_member(team_id, emp_id, name, role) values(?,?,?,?)`
            const values3 = [team_id, data.member_emp_id, data.member_name, data.role]

            await con.query(query3, values3);
            console.log("data inserted into team table...");

            // const query5 = `update team_lead set no_of_members = 1 where team_id = ${team_id}`
            // await con.query(query5);
        }



        // res.send("done....")
        sendResponse(res, 200, "team created successfully")
    } catch (error) {
        console.log(error);
        sendResponse(res, 500, "error in Editing team data", error)


    }
}
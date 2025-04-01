const con = require("../config/db");

exports.teams = async(req,res) => {
    try{
    const query1 = `select name, project_name, DATE_FORMAT(start_date, '%d/%m/%Y') as start_date, no_of_members from team_lead where end_date is null`

    const [teamData] = await con.query(query1)
    res.json({teamData})
    }
    catch{

    }
}

exports.newTeam = async(req,res) => {
    try{
    const data = req.body;

    console.log(data);

    const query1 = `insert into team_lead(emp_id, name, project_name) values(?,?,?)`
    const values = [data.emp_id, data.name, data.project_name]

    const result = await con.query(query1, values)
    const team_id = result[0].insertId

    const members = parseInt(data.members_name.length)
    console.log(data.members_name.length)
    console.log(team_id)

    if(data.members_name.length > 1){
        console.log("hello")
        for(let i=0; i<data.members_name.length; i++){
            console.log("hello again")
            const query2 = `insert into team_member(team_id, emp_id, name, role) values(?,?,?,?)`
            const values2 =[team_id, data.member_emp_id[i], data.members_name[i], data.role[i]]

            await con.query(query2, values2);

            const query4 = `update employee_bd set team_leader_name = '${data.name}' where emp_id = '${data.member_emp_id[i]}'`
            await con.query(query4)
        }
    }

    else{
        const query3 = `insert into team_member(team_id, emp_id, name, role) values(?,?,?,?)`
        const values3 =[team_id, data.member_emp_id, data.members_name, data.role]

        await con.query(query3, values3);
    }

    const query5 = `update team_lead set no_of_members = ${members} where team_id = ${team_id}`
    await con.query(query5);

    res.send("done....")
}
catch{

}    


}

exports.endTeam = async(req,res) => {
    
    const team_id = parseInt(req.body.team_id);

    const query1 = `update team_lead set end_date = CURRENT_TIMESTAMP where team_id = ${team_id}`
    await con.query(query1)

    res.send("done...")
}
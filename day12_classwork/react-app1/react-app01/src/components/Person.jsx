import Course from './Course'

export default function Person(){
    const name = "Shruti Jangate"
    const age = 21
    const addr = "pune"

    return <div>
        <div>
            <h4>{name.toUpperCase()}</h4>
            Age:{age+1}<br/>
            Address: {addr}
            <hr/>
            <Course title = "Mern full stack" duration={80} fees={14000.0}/>
            <Course title="java full stack" duration={129} fees={12200.00}/>
            <Course title="python fulll stack" duration={120} fees={1289.00}/>
            <Course title="agentic ai" duration={100} fees={1200.00}/>
        </div>
    </div>
}
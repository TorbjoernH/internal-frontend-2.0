const StudentRow = (props) => {
    return ( 
        <div className="grid grid-cols-[1fr_7fr_2fr_2fr] gap-x-0.5rem">
            <h4 className="bg-white p-0.5rem ">{props.id}</h4>
            <h4 className="bg-white p-0.5rem">{props.name}</h4>
            <h4 className="bg-white p-0.5rem">{props.status}</h4>
            <h4 className="bg-white p-0.5rem">{props.salaryStatus}</h4>
        </div>
     );
}


export default StudentRow;
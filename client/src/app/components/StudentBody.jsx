const StudentBody = () => {
    return ( 
        <div className="bg-offblack-secondary grid">
            <input type="search" placeholder="SØG EFTER STUDERENDE" className="bg-white bord"/>
            <select className="bg-white bord">
                <option>STATUS</option>
                <option>STATUS LØN</option>
            </select>
            <button className="bg-white bord">+</button>
        </div>
     );
}
 
export default StudentBody;
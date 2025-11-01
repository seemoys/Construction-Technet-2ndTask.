
import "./SideBarSand.css"

function SideBarSand({ onSandClick }) {
    
    let sandArr = ['Manufacture Sand', 'Concrete Sand', 'Plastering Sand'];


    return (
        <>
            <ul className="sand-list">
                {sandArr.map((sand, idx) => (
                    <li key={idx} className="sand-item" onClick={() => onSandClick(sand)}>
                        <img style={{height:"25px"}} src="https://media.gettyimages.com/id/185279448/photo/pile-of-sand.jpg?s=612x612&w=gi&k=20&c=tiJVM6VAtI4cVFFcqbYvVUtjfPq2fJCIWk5ZABoFe8Y=" alt="Sand Image"  />
                        {sand}</li>
                ))}
          </ul>
        </>
    )
    
}
export default SideBarSand;
import './Main.scss'

export default function Main() {
    return (
        <div>
            <div className='main'>
                <div className='tick'>
                    Code a todo list
                    <div className='tickAndTrash'>
                        <input type="checkbox" />
                        <i className="fa-solid fa-trash"></i>
                    </div>
                    <br />
                    Learn React Typescrip
                    <div className='tickAndTrash'>
                        <input type="checkbox" />
                        <i className="fa-solid fa-trash"></i>
                    </div>
                </div>
            </div>
        </div>
    )
}

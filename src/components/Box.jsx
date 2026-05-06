function Box ({ size, children }) 
{
    return (
        <div className = {`box ${size}`} >
            {children}
        </div>
    );
}
export default Box;
const Box = (props) => {
    return (
        <div className="Box w-8/1 h-[100%]  flex justify-center items-center">
           {String.fromCharCode(72-props.ValForAlphabets)}
        </div>
    )
}

export default Box
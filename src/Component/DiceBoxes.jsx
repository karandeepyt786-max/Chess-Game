import { useState } from "react";
import { FaChess, FaChessRook } from "react-icons/fa";
import { FaChessKing } from "react-icons/fa";
import { FaChessKnight } from "react-icons/fa";
import { FaChessPawn } from "react-icons/fa";
import { FaChessQueen } from "react-icons/fa";
import { FaChessBishop } from "react-icons/fa6";

const DiceBoxes = (props) => {

    const [color, setcolor] = useState(false)
    const [PawnColor, setPawnColor] = useState(true)
    const [PawnColorValue, setPawnColorValue] = useState("")
    const [ColoeValuesinArray, setColoeValuesinArray] = useState([])


    const DiceBox = (event) => {


        document.getElementById("MainAllBoxLine2Line2").querySelectorAll(".Dice").forEach((ite) => {


            ite.addEventListener("click", () => {
                setcolor(false)
                // window.location.reload()
            })

        })


        setcolor(!color)

        if (event.target.id == "Pawn" ) {

  console.log("Before Execution ",PawnColorValue)
                 console.log("Before Execution ",ColoeValuesinArray)


                 let update=(event.target.parentElement.closest(".Dice").id).slice(0, 1) + ((Number((event.target.parentElement.closest(".Dice").id).slice(1, 2))) - 1).toString()
                 setColoeValuesinArray(prev=>[...prev,update])
                 
                 
                 
                let  update2=(event.target.parentElement.closest(".Dice").id).slice(0, 1) + ((Number((event.target.parentElement.closest(".Dice").id).slice(1, 2))) - 2).toString()
                 setColoeValuesinArray(prev=>[...prev,update,update2])




                 console.log("After Execution ",PawnColorValue)
                 console.log("After Execution ",ColoeValuesinArray)
        }


       

    }

    return (
        <div id={`${String.fromCharCode(72 - props.AlphabetForDiceBox)}${props.LineNumbering} `} className={`Dice ${String.fromCharCode(72 - props.AlphabetForDiceBox)}${props.LineNumbering} 
${props.ColorOPValue == 1 && props.ForChnage % 2 == 0 ? "bg-white" : "bg-green-400"}
${props.ColorOPValue == 2 && props.ForChnage % 2 != 0 ? "bg-white" : ""}
h-1/8 border-1  flex  items-center justify-center relative ${PawnColor} `} style={{ backgroundColor: color ? "yellow" : "" }} onClick={DiceBox}>
            {/* <FaChessRook/> */}
            {/* {props.AlphabetForDiceBox}{props.ForChnage} */}
            {
                props.ForChnage == 7 ?
                    props.AlphabetForDiceBox == 0 || props.AlphabetForDiceBox == 7 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="Rook" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessRook className="z-0" size={27} /></div> :
                        props.AlphabetForDiceBox == 1 || props.AlphabetForDiceBox == 6 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="Knight" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessKnight className="z-0" size={27} /></div> :
                            props.AlphabetForDiceBox == 2 || props.AlphabetForDiceBox == 5 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="Bishop" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessBishop className="z-0" size={27} /></div> :
                                props.AlphabetForDiceBox == 3 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="King" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessKing className="z-0" size={27} /></div> :
                                    props.AlphabetForDiceBox == 4 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="Queen" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessQueen className="z-0" size={27} /></div> : ""
                    : ""


            }
            {
                props.ForChnage == 0 ?
                    props.AlphabetForDiceBox == 0 || props.AlphabetForDiceBox == 7 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center "> <div id="Rook" className="Dice RedDice w-[100%] h-[100%] flex items-center justify-center absolute z-40"> </div><FaChessRook size={27} color="red" className="z-1" /></div> :
                        props.AlphabetForDiceBox == 1 || props.AlphabetForDiceBox == 6 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center "> <div id="Knight" className="Dice RedDice w-[100%] h-[100%] flex items-center justify-center absolute z-40"> </div><FaChessKnight size={27} color="red" className="z-1" /></div> :
                            props.AlphabetForDiceBox == 2 || props.AlphabetForDiceBox == 5 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center "> <div id="Bishop" className="Dice RedDice w-[100%] h-[100%] flex items-center justify-center absolute z-40"> </div><FaChessBishop size={27} color="red" className="z-1" /></div> :
                                props.AlphabetForDiceBox == 3 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center "> <div id="King" className="Dice RedDice w-[100%] h-[100%] flex items-center justify-center absolute z-40"> </div><FaChessKing size={27} color="red" className="z-1" /></div> :
                                    props.AlphabetForDiceBox == 4 ? <div className="Parent w-[100%] h-[100%] flex items-center justify-center "> <div id="Queen" className="Dice RedDice w-[100%] h-[100%] flex items-center justify-center absolute z-40"> </div><FaChessQueen size={27} color="red" className="z-1" /></div> : ""
                    : ""


            }

            {
                props.ForChnage == 1 && <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="PawnRed" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessPawn className="z-0" color="red" size={27} /></div>
            }
            {

                props.ForChnage == 6 && <div className="Parent w-[100%] h-[100%] flex items-center justify-center"><div id="Pawn" className="Dice  w-[100%] h-[100%] flex items-center justify-center absolute z-40"></div><FaChessPawn className="z-0" size={27} /></div>
            }
        </div>
    )
}

export default DiceBoxes




//             document.getElementById("MainAllBoxLine2Line2").querySelectorAll(".Dice").forEach((ite) => {
// })

 // console.log("data is ", setPawnColorValue((event.target.parentElement.closest(".Dice").id).slice(0, 1) + ((Number((event.target.parentElement.closest(".Dice").id).slice(1, 2))) - 2).toString()))
        // setColoeValuesinArray([...ColoeValuesinArray,PawnColorValue])
 
        // console.log(`${(event.target.parentElement.closest(".Dice").id).slice(0, 1)}7`)
        // console.log(event.target.id)










// (event) => {

//                 console.log(event)
//                 // console.log(event.target.id)
//                 // console.log("type is ", event.target.type)
//                 if (event.target.id) {
//                     console.log("value hai")
//                 } else {
//                     document.querySelectorAll(".Dice").forEach((ite) => {
//                         ite.addEventListener("click", () => {
//                           setcolor(!color)
//                         })
//                     })
//                     // console.log("parent is ", event.target.closest(".Dice").id)
//                     console.log("parent is ", event.target.closest(".Dice"))
//                 }

//                 if (event.target.closest(".Dice").id == "Pawn") {
//                     console.log("this is pawn")
//                     console.log("Also Closest", event.target.closest(".Dice").parentElement.id)
//                     setPawnColor(!PawnColor)
//                     console.log("Slide  value ", console.log((Number(event.target.closest(".Dice").parentElement.id).slice(1, 2))))
//                 }

//             }
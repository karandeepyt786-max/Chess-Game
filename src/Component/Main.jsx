import { useState } from "react"
import Box from "./Box"
import DiceBoxes from "./DiceBoxes"



const Main = () => {

    let Arr = [1, 2, 3, 4, 5, 6, 7, 8]

    return (
        <div id="Main" className="w-[90%] h-[90%] flex flex-col items-center ">

            <div id="MainAllBox" className="w-[50%] h-[100%]   flex flex-col items-center">

                <div id="MainAllBoxLine1" className="w-[80%] h-[10%] flex justify-between items-center">
                    {
                        Arr.map((ite, index) => (
                            <Box ValForAlphabets={index} />
                        ))
                    }


                </div>

                <div id="MainAllBoxLine2" className="w-[100%] h-[80%]  flex justify-center">
                    <div id="MainAllBoxLine2Line1" className="w-[10%] h-[100%]  flex flex-col">
                        {
                            Arr.map((ite, index) => (
                                <div className="Counting w-[100%] h-8/1 flex items-center justify-center">
                                    {ite}
                                </div>
                            ))
                        }
                    </div>

                    <div id="MainAllBoxLine2Line2" className="w-[80%] h-[100%] flex">
                        {
                            Arr.map((ite, index) => (
                                <div className={`line${ite} w-1/8 h-100% border-black `}>
                                    {
                                        Arr.map((item, index2) => (
                                            <DiceBoxes  AlphabetForDiceBox={index}  ForChnage={index2} ColorOPValue={`${ite % 2 == 0 ? 2 : 1}`} forParentNumbering={ite} LineNumbering={item} />
                                        ))
                                    }
                                </div>
                            ))
                        }
                    </div>

                    <div id="MainAllBoxLine2Line3" className="w-[10%] h-[100%] flex  flex-col">
                        {
                            Arr.map((ite, index) => (
                                <div className="Counting w-[100%] h-8/1 flex  justify-center items-center">
                                    {ite}
                                </div>
                            ))
                        }
                    </div>

                </div>


                <div id="MainAllBoxLine3" className="w-[80%] h-[10%]  flex justify-between items-center">
                    {
                        Arr.map((ite, index) => (
                            <Box ValForAlphabets={index} />
                        ))
                    }


                </div>

            </div>
        </div>
    )
}

export default Main
import React from 'react';
import { MdCancel } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import { useState, useEffect } from 'react';

function CardAdd(props) {

    const [card, setCard] = useState("");
    const [show, setShow] = useState(false);
    const [mounted, setMounted] = useState(false);

    const saveCard = () => {
        if(!card) return;
        props.getCard(card);
        setCard("");
        setShow(!show);
    }

    useEffect(() => {
        if (show) {
            // Small delay to trigger transition after mount
            requestAnimationFrame(() => setMounted(true));
        } else {
            setMounted(false);
        }
    }, [show]);

    const handleClose = () => {
        setMounted(false);
        setTimeout(() => setShow(false), 250); // Wait for exit animation
    };

    return (
        <div>
            <div className='flex flex-col gap-2'>

                {show && (
                    <div
                        style={{
                            opacity: mounted ? 1 : 0,
                            transform: mounted ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.97)',
                            transition: 'opacity 250ms ease, transform 250ms ease',
                        }}
                    > 
                        <textarea
                            value={card}
                            onChange={(e) => setCard(e.target.value)}
                            name=""
                            cols="30"
                            id=""
                            className="w-full resize-none bg-[#0d1117] border border-[#30363d] rounded-md p-2 text-sm text-[#c9d1d9] placeholder:text-gray-500 focus:outline-none focus:border-[#2f81f7] focus:ring-1 focus:ring-[#2f81f7] transition-all"
                            placeholder="Enter a title for this card..."
                        ></textarea>

                        <div className='flex justify-between items-center pt-2'>
                            <button onClick={()=>saveCard()} className='bg-[#238636] hover:bg-[#2ea043] px-3 py-1.5 rounded-md text-sm font-medium text-white transition-all'>
                                Add Card
                            </button>

                            <button onClick={handleClose} className='p-1.5 rounded-md hover:bg-[#21262d] transition-all'>
                                <MdCancel size={18} className="text-gray-400 hover:text-white" />
                            </button>
                        </div>
                    </div>
                )}

                <div
                    style={{
                        opacity: show ? 0 : 1,
                        transform: show ? 'translateY(4px) scale(0.97)' : 'translateY(0) scale(1)',
                        pointerEvents: show ? 'none' : 'auto',
                        transition: 'opacity 200ms ease, transform 200ms ease',
                        position: show ? 'absolute' : 'relative',
                        visibility: show ? 'hidden' : 'visible',
                    }}
                >
                    <button
                        onClick={() => setShow(true)}
                        className='flex items-center text-sm text-gray-400 hover:text-[#c9d1d9] hover:bg-[#161b22] px-3 py-1.5 rounded-md transition-all w-fit mx-auto mt-2'
                    >
                        <FaPlus className="mr-2 text-xs" /> Add a card
                    </button>
                </div>

            </div>
        </div>
    );
}

export default CardAdd;
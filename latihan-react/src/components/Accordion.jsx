import { createContext, useContext, useState } from "react";

const AccordionContext = createContext(null);

function Accordion({ children }) {
    const [openItem, setOpenItem] = useState(null);

    return (
        <AccordionContext.Provider value={{openItem, setOpenItem}}>
            {children}
        </AccordionContext.Provider>
    )
}

function AccordionItem({ children }) {
    return (
        <div>
            {children}
        </div>
    )
}

function AccordionTrigger({ value, children }) {
    const { openItem, setOpenItem } = useContext(AccordionContext);

    return (
        <button type="button" 
            aria-expanded={openItem === value}
            onClick={() => {
            setOpenItem(openItem === value ? null : value);
        }}>
            {children}
        </button>
    )
}

function AccordionContent({ value, children }) {
    const { openItem } = useContext(AccordionContext);

    return openItem === value ? <div>{children}</div> : null;
}


Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;

export default Accordion;
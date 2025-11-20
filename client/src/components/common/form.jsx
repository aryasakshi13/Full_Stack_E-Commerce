import { href } from "react-router-dom";


function CommonForm(formControls){
     return(
        <form>
           <div className="flex flex-col gap-3">
            {
               formControls.map(controlItem=> <div className="grid w-full gap-1.5" key={controlItem.name}>
                   <Label>{controlItem.label}</Label>
                    {
                      renderInputsByComponentType(ControlItem)
                      //jhgfvgbhnjnhbgvfcdfvgbhn
                    }
               </div>)
            }

           </div>
       </form>
    );
}
export default CommonForm;
import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import CounterFunction from "../components/Counter";
import CounterProps from "../components/CounterProps";
// describe("Counter Text",()=>{

//     it('Intial State value check', ()=>{
//       render(<CounterProps initial={100}/>); 
     
//       const count= screen.getByTestId('count1');
//       expect(count.textContent).toBe('100')
//     });
//     it('Intial State value ', ()=>{
//       render(<CounterProps initial={110}/>); 
     
//       const count= screen.getByTestId('count1');
//       expect(count.textContent).toBe('110')
//     });
//     it('Intial State ', ()=>{
//       render(<CounterProps initial={1100}/>); 
     
//       const count= screen.getByTestId('count1');
//       expect(count.textContent).toBe('100')
//     });
//     it('Intial ', ()=>{
//       render(<CounterProps initial={100}/>); 
     
//       const count= screen.getByTestId('count1');
//       expect(count.textContent).toBe('1200')
//     });


// })


// describe('Component Testing' ,()=>{
 
// beforeEach(()=>{  render(<CounterFunction/>); } )
// //test1
// test('Check Heading in component',()=>{
//     const text = screen.getByText('Welcome to react app');
//     expect(text).toBeInTheDocument();
// });
 
// //test2
// test('Intial State value check', ()=>{
//   const count= screen.getByTestId('count');
//   expect(count.textContent).toBe('0')
// });
 
// //test3
// test('check click event on button',()=>{
//     const count= screen.getByTestId('count');
//     const button = screen.getByText('ClickMe');
//     fireEvent.click(button);
//     fireEvent.click(button);
//     expect(count.textContent).toBe('2')
 
// });
 
// }); // end of describe()
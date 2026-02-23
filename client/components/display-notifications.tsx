import React from "react";



interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const DisplayNotifications = ({ open, setOpen }: Props) => {
  return (
    <>
   
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm
        transition-opacity duration-300 ease-in-out
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

    
      <main
        className={`fixed top-0 right-0 h-screen w-[350px] bg-white z-50 shadow-xl
        transform transition-transform duration-500 ease-in-out
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-semibold text-lg">Notifications</h3>
          <button onClick={() => setOpen(false)}>✕</button>
        </div>

        <div className="p-4 text-sm">
          <p>No new notifications.</p>
        </div>
      </main>
    </>
  );
};

export default DisplayNotifications;

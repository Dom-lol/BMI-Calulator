function Header() {
  return (
    <header className="w-full bg-blue-500 h-14 md:h-20 flex items-center gap-3 px-6 md:px-16 lg:pl-[100px] shadow-sm">
      <div className="text-xl sm:text-2xl md:text-4xl uppercase flex items-center text-white font-bold tracking-wide">
        Domlol <span className="pl-3 md:pl-4 font-light opacity-75">|</span>
      </div>

      <div className="text-base sm:text-xl md:text-2xl text-yellow-400 font-semibold flex items-center">
        BMI Calculator
      </div>
    </header>
  );
}

export default Header;

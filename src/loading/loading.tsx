import { LogoIcon } from "@/assets/logo";


const GlobalLoading = () => {
  return (
    <div className={`fixed inset-0 z-9999 bg-black flex items-center justify-center transition-opacity duration-200`}>
      <div className='flex flex-col items-center gap-3 text-white'>
        <div className='w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin'></div>
        <p className='text-sm font-medium tracking-wide uppercase'>Loading...</p>
      </div>
    </div>
  );
};

export default GlobalLoading;

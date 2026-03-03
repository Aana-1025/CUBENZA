const MainLayout = ({ children }) => {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      {children}
    </div>
  );
};

export default MainLayout;
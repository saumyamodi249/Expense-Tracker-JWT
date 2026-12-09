import React from 'react';
import { Button } from 'antd';
import { RxPlus } from 'react-icons/rx';
import CategoryNav from './CategoryNav';

interface CategorydescriptionProps {
  onAddClick: () => void;
}

export const Categorydescription: React.FC<CategorydescriptionProps> = ({ onAddClick }) => {
  return (
    <div className="flex flex-col gap-0.5 sm:gap-1 w-full">
      <CategoryNav />

      <div className="flex items-center justify-between gap-3 sm:gap-4 pt-0.5 w-full">
        <div className="min-w-0">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-font m-0 tracking-tight">
            Categories
          </h1>
          <p className="text-[11px] sm:text-xs lg:text-sm text-font-secondary mt-0.5 sm:mt-1 mb-0">
            Group your spending and keep budgets in check.
          </p>
        </div>

        <Button
          type="primary"
          icon={<RxPlus size={15} />}
          onClick={onAddClick}
          className="shrink-0 h-8 sm:h-9 lg:h-10 bg-primary hover:bg-primary-hover text-white text-xs lg:text-sm font-semibold px-3 sm:px-3.5 lg:px-5 rounded-full flex items-center gap-1.5 cursor-pointer shadow-xs border-none"
        >
          Add Category
        </Button>
      </div>
    </div>
  );
};

export default Categorydescription;

import React from 'react';
import { Button, Card } from 'antd';
import { FiShoppingBag } from 'react-icons/fi';
import { CategoryProgressBar } from '../../../Categories/card/CategoryProgressBar';
import { getCategoryIconElement } from '../../../Categories/constants/categoryConstants';
import { useDashboardPreview } from '../../hooks/DashboardPreview';

const DashboardPreview: React.FC = () => {
  const {
    liveBudget,
    liveSpent,
    statusText,
    progressPercent,
    isOver,
    recentItems,
    onViewAll,
  } = useDashboardPreview();

  return (
    <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs">
      <div className="text-base sm:text-lg lg:text-xl font-bold text-font mb-3 lg:mb-4 tracking-tight">
        Dashboard preview
      </div>

      <div className="rounded-xl border border-border bg-background p-3 lg:p-4 mb-3 lg:mb-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] lg:text-xs text-font-secondary">Total Budget</div>
            <div className="text-xl lg:text-2xl font-bold text-font tracking-tight mt-0.5 tabular-nums">
              {liveBudget}
            </div>
          </div>
          <div
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
              isOver ? 'text-error bg-error/10' : 'text-success bg-success/10'
            }`}
          >
            {statusText}
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-background-secondary border border-border">
          <div className="flex items-center justify-between text-xs text-font-secondary mb-1.5">
            <div>Monthly budget</div>
            <div className="font-semibold text-font">{progressPercent}%</div>
          </div>
          <CategoryProgressBar percent={progressPercent} isOver={isOver} />
          <div className="flex items-center justify-between text-[11px] text-font-secondary mt-2 tabular-nums">
            <div>{liveSpent} spent</div>
            <div>{liveBudget} total</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between mb-1">
          <div className="text-xs font-semibold text-font-secondary uppercase tracking-wider">
            Recent activity
          </div>
          <Button
            type="link"
            size="small"
            onClick={onViewAll}
            className="text-xs text-font-secondary hover:underline cursor-pointer p-0 h-auto"
          >
            View all
          </Button>
        </div>

        {recentItems.length === 0 ? (
          <div className="p-4 rounded-xl border border-dashed border-border bg-modal-input text-center text-xs text-font-secondary">
            No recent transactions recorded yet.
          </div>
        ) : (
          recentItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-2.5 lg:p-3 rounded-xl border border-border bg-background"
            >
              <div className="flex items-center gap-2.5 lg:gap-3">
                <div
                  className={`w-8 h-8 lg:w-9 lg:h-9 rounded-xl flex items-center justify-center shrink-0 cat-badge-${item.colorKey} bg-background-secondary text-primary`}
                >
                  {item.iconName ? (
                    getCategoryIconElement(item.iconName, 16)
                  ) : (
                    <FiShoppingBag size={16} />
                  )}
                </div>
                <div>
                  <div className="text-sm lg:text-[16px] font-semibold text-font leading-tight">
                    {item.categoryName}
                  </div>
                  {item.note && (
                    <div className="text-[11px] text-font-secondary mt-0.5 line-clamp-1">
                      {item.note}
                    </div>
                  )}
                  <div className="text-[10px] text-font-tertiary mt-0.5 flex items-center gap-1.5">
                    <div>{item.date}</div>
                    {item.time && <div className="text-[8px]">•</div>}
                    {item.time && <div>{item.time}</div>}
                  </div>
                </div>
              </div>
              <div className="text-xs font-semibold text-font shrink-0 tabular-nums">
                {item.formattedAmount}
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export default DashboardPreview;

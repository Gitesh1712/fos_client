import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const DeliveryScheduleSection = ({ selectedSchedule, onScheduleSelect, specialInstructions, onInstructionsChange }) => {
  const scheduleOptions = [
    {
      id: 'asap',
      title: 'ASAP',
      description: 'Delivery in 30-45 minutes',
      icon: 'Zap'
    },
    {
      id: 'scheduled',
      title: 'Schedule for Later',
      description: 'Choose your preferred time',
      icon: 'Clock'
    }
  ];

  return (
    <div className="bg-card rounded-xl shadow-md p-4 md:p-6 lg:p-8">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-4 md:mb-6">
        Delivery Schedule
      </h2>
      <div className="space-y-3 md:space-y-4 mb-6">
        {scheduleOptions?.map((option) => (
          <div
            key={option?.id}
            onClick={() => onScheduleSelect(option?.id)}
            className={`p-4 md:p-5 rounded-lg border-2 cursor-pointer transition-base ${
              selectedSchedule === option?.id
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 flex items-center justify-center ${
                selectedSchedule === option?.id
                  ? 'border-primary bg-primary' :'border-border'
              }`}>
                {selectedSchedule === option?.id && (
                  <Icon name="Check" size={12} color="#FFFFFF" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Icon name={option?.icon} size={20} className="text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-foreground">
                      {option?.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {option?.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedSchedule === 'scheduled' && (
        <div className="mb-6">
          <Input
            label="Preferred Delivery Time"
            type="datetime-local"
            min={new Date()?.toISOString()?.slice(0, 16)}
            required
          />
        </div>
      )}
      <Input
        label="Special Instructions (Optional)"
        type="text"
        placeholder="Add delivery notes, gate code, etc."
        value={specialInstructions}
        onChange={(e) => onInstructionsChange(e?.target?.value)}
        description="Any specific instructions for the delivery person"
      />
    </div>
  );
};

export default DeliveryScheduleSection;
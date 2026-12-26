import * as React from 'react';
import { RadioGroup as RadioGroup$1 } from 'radix-ui';

declare function RadioGroup({ className, onKeyDown, ...props }: React.ComponentProps<typeof RadioGroup$1.Root>): React.JSX.Element;
declare function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroup$1.Item>): React.JSX.Element;

type RadioGroupProps = React.ComponentProps<typeof RadioGroup>;
type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupItem>;

export { RadioGroup, RadioGroupItem, type RadioGroupItemProps, type RadioGroupProps };

import * as React from 'react';
import { OTPInput } from 'input-otp';

declare function InputOTP({ className, containerClassName, ...props }: React.ComponentProps<typeof OTPInput> & {
    containerClassName?: string;
}): React.JSX.Element;
declare function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function InputOTPSlot({ index, className, ...props }: React.ComponentProps<"div"> & {
    index: number;
}): React.JSX.Element;
declare function InputOTPSeparator({ ...props }: React.ComponentProps<"div">): React.JSX.Element;

type InputOTPProps = React.ComponentProps<typeof InputOTP>;
type InputOTPGroupProps = React.ComponentProps<typeof InputOTPGroup>;
type InputOTPSlotProps = React.ComponentProps<typeof InputOTPSlot>;
type InputOTPSeparatorProps = React.ComponentProps<typeof InputOTPSeparator>;

export { InputOTP, InputOTPGroup, type InputOTPGroupProps, type InputOTPProps, InputOTPSeparator, type InputOTPSeparatorProps, InputOTPSlot, type InputOTPSlotProps };

import React from 'react';
import SpecialNoticeLetter from './SpecialNoticeLetter';

export default function LoveLetter({ title, text, videoBgUrl, recipientName }) {
  return (
    <SpecialNoticeLetter
      title={title}
      text={text}
      videoBgUrl={videoBgUrl}
      recipientName={recipientName}
    />
  );
}


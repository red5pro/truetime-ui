import { useLayoutEffect, useRef, useState } from 'react';
import ButtonBase from '@mui/material/ButtonBase';
import type { SxProps, Theme } from '@mui/material/styles';
import { radii } from '../../tokens/tokens.js';
import { useUiText } from '../../text/UiText.js';
import { focusRingStyle } from '../styleUtils.js';
import { Text, type TextProps } from '../Typography/Typography.js';

export interface ExpandableTextProps {
  children: string;
  /** Lines shown before "Show more". */
  lines?: number;
  variant?: TextProps['variant'];
  tone?: TextProps['tone'];
  sx?: SxProps<Theme>;
}

/**
 * Text cut to a few lines (two by default) when it's longer, with a "Show more" / "Show less"
 * toggle to read all of it. The toggle only shows while the text doesn't fit.
 */
export function ExpandableText({
  children,
  lines = 2,
  variant = 'caption',
  tone,
  sx,
}: ExpandableTextProps) {
  const text = useUiText();
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [long, setLong] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !expanded) setLong(el.scrollHeight > el.clientHeight + 1);
  }, [children, lines, expanded]);

  return (
    <>
      <Text
        ref={ref}
        variant={variant}
        tone={tone}
        component="p"
        sx={[
          !expanded && {
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: lines,
            overflow: 'hidden',
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        {children}
      </Text>
      {long && (
        <ButtonBase
          aria-expanded={expanded}
          onClick={() => setExpanded((open) => !open)}
          sx={(theme) => ({
            mt: 0.25,
            borderRadius: `${radii.control}px`,
            '&.Mui-focusVisible': focusRingStyle(theme),
          })}
        >
          <Text
            variant="caption"
            tone="muted"
            component="span"
            sx={{ textDecoration: 'underline' }}
          >
            {expanded ? text.showLess : text.showMore}
          </Text>
        </ButtonBase>
      )}
    </>
  );
}

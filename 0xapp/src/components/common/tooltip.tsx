import React, { HTMLAttributes } from 'react';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import styled from 'styled-components';

import { InfoIcon } from './icons/info_icon';
import { InfoIconFull } from './icons/info_icon_full';

export enum IconType {
    Line,
    Fill,
}

interface Props extends HTMLAttributes<HTMLDivElement> {
    description?: string;
    iconType?: IconType;
}

const TooltipPopup = styled.div`
    cursor: pointer;
    display: flex;
    justify-content: center;
    outline: none;
    position: relative;

    .reactTooltip {
        background-color: ${props => props.theme.componentsTheme.tooltipBackgroundColor};
        color: ${props => props.theme.componentsTheme.tooltipTextColor};
        border-radius: 3px;
        font-size: 13px;
        max-width: 250px;
        padding: 8px 21px;
        text-align: left;
        white-space: pre-line;
        z-index: 999;
    }
`;

let nextTooltip = 0;

export const Tooltip: React.FC<Props> = props => {
    const { iconType = IconType.Line, description, ...restProps } = props;
    const [id] = React.useState(() => {
        nextTooltip += 1;
        return `info-tooltip-${nextTooltip}`;
    });
    const text = description && description.replace(/<br \/>/g, '\n');
    const tooltipIcon = iconType === IconType.Fill ? <InfoIconFull /> : <InfoIcon />;

    return (
        <TooltipPopup data-tooltip-id={id} tabIndex={0} {...restProps}>
            {tooltipIcon}
            <ReactTooltip
                id={id}
                className="reactTooltip"
                content={text}
                positionStrategy="fixed"
                float={true}
                opacity={1}
            />
        </TooltipPopup>
    );
};

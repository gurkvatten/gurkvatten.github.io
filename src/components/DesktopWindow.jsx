/* eslint-disable react/prop-types */
import { useRef } from 'react';

export default function DesktopWindow({
    id,
    title,
    icon,
    isActive,
    isCollapsed,
    isZoomed,
    position,
    width = 680,
    maxHeight = 'calc(100vh - 136px)',
    zIndex = 20,
    onFocus,
    onClose,
    onToggleCollapse,
    onToggleZoom,
    onMove,
    statusBar,
    isMobile = false,
    closeLabel = 'Close',
    zoomLabel = 'Zoom',
    collapseLabel = 'Collapse',
    children,
}) {
    const dragRef = useRef(null);

    const handleTitlePointerDown = (event) => {
        if (isMobile || isZoomed) return;
        if (event.target.closest('button')) return;
        event.preventDefault();
        onFocus?.();

        const startX = event.clientX;
        const startY = event.clientY;
        const origX = position.x;
        const origY = position.y;
        dragRef.current = { startX, startY, origX, origY };

        const handlePointerMove = (moveEvent) => {
            if (!dragRef.current) return;
            const dx = moveEvent.clientX - dragRef.current.startX;
            const dy = moveEvent.clientY - dragRef.current.startY;
            const maxX = Math.max(24, window.innerWidth - 180);
            const maxY = Math.max(40, window.innerHeight - 96);
            const nextX = Math.min(maxX, Math.max(-width + 180, dragRef.current.origX + dx));
            const nextY = Math.min(maxY, Math.max(36, dragRef.current.origY + dy));
            onMove?.({ x: nextX, y: nextY });
        };

        const handlePointerUp = () => {
            dragRef.current = null;
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
    };

    const desktopStyle = isMobile
        ? undefined
        : isZoomed
            ? {
                position: 'fixed',
                top: 38,
                left: 16,
                right: 16,
                bottom: 84,
                width: 'auto',
                maxHeight: 'none',
                zIndex,
            }
            : {
                position: 'fixed',
                top: position.y,
                left: position.x,
                width: `min(${width}px, calc(100vw - 32px))`,
                maxHeight: isCollapsed ? 'auto' : maxHeight,
                zIndex,
            };

    return (
        <section
            id={id}
            aria-label={title}
            className={`desk-window ${isActive ? 'is-active' : 'is-inactive'} ${isCollapsed ? 'is-collapsed' : ''} ${isZoomed ? 'is-zoomed' : ''} ${isMobile ? 'is-mobile' : ''}`}
            style={desktopStyle}
            onPointerDown={() => onFocus?.()}
        >
            <div
                className="desk-titlebar"
                onPointerDown={handleTitlePointerDown}
                onDoubleClick={() => onToggleCollapse?.()}
            >
                <div className="desk-titlebar-left">
                    {!isMobile && onClose && (
                        <button
                            type="button"
                            className="desk-win-btn desk-btn-close"
                            onClick={(e) => {
                                e.stopPropagation();
                                onClose();
                            }}
                            aria-label={closeLabel}
                            title={closeLabel}
                        />
                    )}
                </div>

                <div className="desk-pinstripes" aria-hidden="true" />

                <div className="desk-title-cluster">
                    {icon && <span className="desk-title-icon" aria-hidden="true">{icon}</span>}
                    <h2 className="desk-title-text">{title}</h2>
                </div>

                <div className="desk-pinstripes" aria-hidden="true" />

                <div className="desk-titlebar-right">
                    {!isMobile && onToggleZoom && (
                        <button
                            type="button"
                            className="desk-win-btn desk-btn-zoom"
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleZoom();
                            }}
                            aria-label={zoomLabel}
                            title={zoomLabel}
                        />
                    )}
                    {onToggleCollapse && (
                        <button
                            type="button"
                            className="desk-win-btn desk-btn-shade"
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleCollapse();
                            }}
                            aria-label={collapseLabel}
                            aria-expanded={!isCollapsed}
                            title={collapseLabel}
                        />
                    )}
                </div>
            </div>

            {!isCollapsed && (
                <>
                    <div className="desk-window-body">
                        {children}
                    </div>
                    {statusBar && (
                        <div className="desk-statusbar">
                            <span>{statusBar}</span>
                            {!isMobile && <span className="desk-resize-grip" aria-hidden="true" />}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

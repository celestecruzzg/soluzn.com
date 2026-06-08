'use client';

import { useState, useCallback } from 'react';
import type { MouseEvent } from 'react';

export const useModal = (initialState: boolean = false) => {
    const [showModal, setShowModal] = useState(initialState);

    const openModal = useCallback((e?: MouseEvent) => {
        if (e) e.preventDefault();
        setShowModal(true);
    }, []);

    const closeModal = useCallback(() => {
        setShowModal(false);
    }, []);

    const modalProps = {
        open: showModal,
        onClose: closeModal,
    };

    return {
        showModal,
        openModal,
        closeModal,
        modalProps,
    };
};
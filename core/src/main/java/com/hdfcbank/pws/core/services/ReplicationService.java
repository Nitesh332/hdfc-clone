package com.hdfcbank.pws.core.services;

public interface ReplicationService {
    @SuppressWarnings("java:S1197")
    boolean replicatePageContent(String path[]);
    @SuppressWarnings("java:S1197")
    void activatePageAssets(String path[]);
}
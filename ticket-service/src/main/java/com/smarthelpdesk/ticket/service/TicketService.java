package com.smarthelpdesk.ticket.service;

import com.smarthelpdesk.dto.request.TicketRequest;
import com.smarthelpdesk.dto.response.TicketResponse;
import com.smarthelpdesk.ticket.client.AIServiceClient;
import com.smarthelpdesk.ticket.entity.Ticket;
import com.smarthelpdesk.ticket.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TicketService {

    private final TicketRepository ticketRepository;
    private final AIServiceClient aiServiceClient;

    @Transactional
    public TicketResponse createTicket(TicketRequest request) {
        log.info("Creating new ticket: {}", request.getTitle());

        // Get AI suggestion
        String aiSuggestion = aiServiceClient.getSuggestion(
                request.getTitle() + ": " + request.getDescription()
        );

        Ticket ticket = Ticket.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .priority(request.getPriority().toUpperCase())
                .status("OPEN")
                .aiSuggestedSolution(aiSuggestion)
                .build();

        Ticket savedTicket = ticketRepository.save(ticket);
        log.info("Ticket created with ID: {}", savedTicket.getId());

        return mapToResponse(savedTicket);
    }

    public TicketResponse getTicketById(Long id) {
        log.info("Fetching ticket with ID: {}", id);
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found with id: " + id));
        return mapToResponse(ticket);
    }

    public List<TicketResponse> getAllTickets() {
        log.info("Fetching all tickets");
        return ticketRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public TicketResponse updateTicket(Long id, TicketRequest request) {
        log.info("Updating ticket with ID: {}", id);
        
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket not found with id: " + id));

        ticket.setTitle(request.getTitle());
        ticket.setDescription(request.getDescription());
        ticket.setPriority(request.getPriority().toUpperCase());

        Ticket updatedTicket = ticketRepository.save(ticket);
        log.info("Ticket updated: {}", updatedTicket.getId());

        return mapToResponse(updatedTicket);
    }

    @Transactional
    public void deleteTicket(Long id) {
        log.info("Deleting ticket with ID: {}", id);
        if (!ticketRepository.existsById(id)) {
            throw new RuntimeException("Ticket not found with id: " + id);
        }
        ticketRepository.deleteById(id);
        log.info("Ticket deleted: {}", id);
    }

    private TicketResponse mapToResponse(Ticket ticket) {
        return TicketResponse.builder()
                .id(ticket.getId())
                .title(ticket.getTitle())
                .description(ticket.getDescription())
                .status(ticket.getStatus())
                .priority(ticket.getPriority())
                .aiSuggestedSolution(ticket.getAiSuggestedSolution())
                .createdAt(ticket.getCreatedAt())
                .updatedAt(ticket.getUpdatedAt())
                .build();
    }

}

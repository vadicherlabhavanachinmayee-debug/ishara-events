
package com.ishara.backend.controller;

import com.ishara.backend.entity.Enquiry;
import com.ishara.backend.service.EnquiryService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enquiry createEnquiry(
            @Valid @RequestBody Enquiry enquiry) {

        return enquiryService.saveEnquiry(enquiry);
    }
}

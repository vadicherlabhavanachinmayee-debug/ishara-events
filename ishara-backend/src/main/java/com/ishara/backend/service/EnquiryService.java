
package com.ishara.backend.service;

import com.ishara.backend.entity.Enquiry;
import com.ishara.backend.repository.EnquiryRepository;
import org.springframework.stereotype.Service;

@Service
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;

    public EnquiryService(EnquiryRepository enquiryRepository) {
        this.enquiryRepository = enquiryRepository;
    }

    public Enquiry saveEnquiry(Enquiry enquiry) {
        enquiry.setStatus("NEW");
        return enquiryRepository.save(enquiry);
    }
}

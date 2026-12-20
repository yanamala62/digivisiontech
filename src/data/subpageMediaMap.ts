export interface DeploymentScenario {
  label: string;
  image: string;
  description?: string;
}

export interface SubpageMedia {
  hero?: string;
  overviewDiagram?: string;
  usps: string[];
  features: string[];
  diagrams: string[];
  scenarioHeading?: string;
  scenarioSubtitle?: string;
  scenarios?: DeploymentScenario[];
}

export const NETWORKING_SCENARIOS: DeploymentScenario[] = [
  { label: "Hotel's Outdoors", image: '/assets/networking/scenario-hotel-outdoors.jpg' },
  { label: 'Business Park', image: '/assets/networking/scenario-business-park.jpg' },
  { label: 'Campus & Atrium', image: '/assets/networking/high-density-campus-wifi.jpg' },
  { label: 'Farm & Estate', image: '/assets/networking/scenario-farm-estate.jpg' },
  { label: 'Parking Lot', image: '/assets/networking/scenario-parking-lot.jpg' },
  { label: 'Warehouse & Garage', image: '/assets/networking/scenario-warehouse-garage.jpg' },
];

export const SOLUTION_MEDIA: Record<string, SubpageMedia> = {
  "access-control-integration-solution": {
    "hero": "/wp-content/uploads/2023/06/Access-Control.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Integrated-Security-Management-Solutions.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Prevent-Tailgaiting.webp",
      "/wp-content/uploads/2023/06/Unified-Software-for-Video-Surveillance-and-Access.png",
      "/wp-content/uploads/2023/06/Accurate-Tracking-During-Emergency.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/UnifiedAccess-and-Surveillance-Management.svg",
      "/wp-content/uploads/2023/06/Real-Time-Event-Synchronization.svg",
      "/wp-content/uploads/2023/06/Enhanced-Security-Protocols.svg",
      "/wp-content/uploads/2024/03/Reports-and-Charts.svg",
      "/wp-content/uploads/2023/06/Scalable-Architecture-ipvs.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg"
    ],
    "diagrams": []
  },
  "parking-management-solution": {
    "hero": "/wp-content/uploads/2023/06/solution-bannerimg.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Parking-Lot-Video-Surveillance-2.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Prevent-Entry-of-Unauthorized-Vehicles.webp",
      "/wp-content/uploads/2023/06/Parking-Guidance-System-at-the-Entrance.webp",
      "/wp-content/uploads/2023/06/Parking-Lot-Video-Surveillance-1.webp",
      "/wp-content/uploads/2023/06/Access-Control-Integration.webp",
      "/wp-content/uploads/2023/06/Monitor-the-Direction-Vehicles-Movement-Through-Entry_Exit-.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multi-Level-Parking-Management.svg",
      "/wp-content/uploads/2024/03/Parking-Slot-Monitoring.svg",
      "/wp-content/uploads/2023/06/Real-Time-Vehicle-Count-and-Driveway-Monitoring.svg",
      "/wp-content/uploads/2023/06/Advanced-Vehicle-Search-and-Tracking.svg",
      "/wp-content/uploads/2023/06/Interactive-Parking-Monitoring-with-Widgets.svg",
      "/wp-content/uploads/2024/03/Reports-and-Charts.svg"
    ],
    "diagrams": []
  },
  "weighbridge-monitoring-solution": {
    "hero": "/wp-content/uploads/2023/06/Weighbridge_Monitoring.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Matrix-IPVS-Weighbridge-Monitoring-Solution.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Prevent-Entry-of-Unauthorized-Vehicles-.webp",
      "/wp-content/uploads/2023/06/Weighbridge-CCTV-Software.png",
      "/wp-content/uploads/2023/06/Get-Detailed-Receipts-as-Evidence.webp",
      "/wp-content/uploads/2023/06/Avoid-False-Claims-with-Snapshots-and-Video-Record.png",
      "/wp-content/uploads/2023/06/Automatic-Weighbridge-System.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Icon-Weighbridge.svg",
      "/wp-content/uploads/2023/06/Multi-Terminal-Support.svg",
      "/wp-content/uploads/2024/03/Profile-based-Vehicle-Detection.svg",
      "/wp-content/uploads/2023/06/Custom-Transaction-Receipts.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/Secure-Fleet-and-Driver-Access.svg"
    ],
    "diagrams": []
  },
  "perimeter-security-solution": {
    "hero": "/wp-content/uploads/2023/06/Perimeter-Security-Solution.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Perimeter-Security-Systems.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Distant-Threat-Detection-and-Safeguarding-Boundaries.webp",
      "/wp-content/uploads/2023/06/Intrusion-Prevention-System.png",
      "/wp-content/uploads/2023/06/Warning-Potential-Intruders-with-Two-way-Audio-Communication-.webp",
      "/wp-content/uploads/2023/06/Playback-and-Investigation-of-Important-Events-2.png",
      "/wp-content/uploads/2023/06/Instant-Alerts-for-Quick-Response-Times-.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Cyber-Secured-Surveillance.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/User-Friendly-System.svg",
      "/wp-content/uploads/2024/03/Global-License-Plate-Support.svg",
      "/wp-content/uploads/2023/06/Playback-and-Investigations.svg",
      "/wp-content/uploads/2023/06/Real-Time-Alerts-and-Notifications.svg"
    ],
    "diagrams": []
  },
  "automatic-number-plate-recognition": {
    "hero": "/wp-content/uploads/2024/03/Banner.webp",
    "overviewDiagram": "/wp-content/uploads/2024/03/Solutions_Diagram.webp",
    "usps": [
      "/wp-content/uploads/2024/03/Advanced-Parking-Management.webp",
      "/wp-content/uploads/2024/03/Vehicle-Whitelisting-Black-Listing.webp",
      "/wp-content/uploads/2024/03/Weighbridge-Integration.webp",
      "/wp-content/uploads/2024/03/Access-Control-Integration.webp",
      "/wp-content/uploads/2024/03/Real-time-Notifications.webp"
    ],
    "features": [
      "/wp-content/uploads/2024/03/Profile-based-Vehicle-Detection.svg",
      "/wp-content/uploads/2024/03/Parking-Slot-Monitoring.svg",
      "/wp-content/uploads/2024/03/Post-Incident-Investigation.svg",
      "/wp-content/uploads/2024/03/Reports-and-Charts.svg",
      "/wp-content/uploads/2024/03/Edit-and-Correct-Entries.svg",
      "/wp-content/uploads/2024/03/Global-License-Plate-Support.svg"
    ],
    "diagrams": []
  },
  "centralized-video-surveillance-solution": {
    "hero": "/wp-content/uploads/2023/06/Centralized-Video-Surveillance-1.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Centralized-IP-based-Video-Surveillance-Solutions-1.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Remote-Monitoring-of-Premises-Made-Easy-1.webp",
      "/wp-content/uploads/2023/06/Playback-and-Investigation-of-Important-Events-1.png",
      "/wp-content/uploads/2023/06/Customized-Solution-to-Match-the-Organizations-Hierarchy-2.webp",
      "/wp-content/uploads/2023/06/Integration-with-Access-Control-2.webp",
      "/wp-content/uploads/2023/06/Real-time-Notifications-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/User-Friendly-System.svg",
      "/wp-content/uploads/2023/06/Cyber-Secured-Surveillance.svg",
      "/wp-content/uploads/2023/06/Secure-Remote-Access.svg",
      "/wp-content/uploads/2023/06/Never-Lose-VideoFootage.svg",
      "/wp-content/uploads/2023/06/Quick-Search-and-Retrieval.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg"
    ],
    "diagrams": []
  },
  "access-control-solution": {
    "hero": "/wp-content/uploads/2023/06/Access-Control-Web-Banner-1-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Access-Control-Solution-Overview-01-1-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Zone-based-1.webp",
      "/wp-content/uploads/2023/06/Higher-Scalability-and-Reliability-1.webp",
      "/wp-content/uploads/2023/06/Advanced-AC-1.webp",
      "/wp-content/uploads/2023/06/Instant-Notifications-1.webp",
      "/wp-content/uploads/2023/06/Integration-with-Fire-Alarm-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multiple-Credential-Support-01-2.svg",
      "/wp-content/uploads/2023/06/Automatic-Template-Distribution-01-2.svg",
      "/wp-content/uploads/2023/06/Centralized-Monitoring-and-Control-01-2.svg",
      "/wp-content/uploads/2023/06/Whos-In-01-2.svg",
      "/wp-content/uploads/2023/06/Reports-and-Charts-01-2.svg",
      "/wp-content/uploads/2023/06/Secured-Communication-01-2.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/ACM_Process-Diagram-copy.webp"
    ]
  },
  "elevator-access-control-solution": {
    "hero": "/wp-content/uploads/2023/06/Access-Control_Elevator_Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Access-Control_Elevator_Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/User-Access-to-Authorized-Floor.webp",
      "/wp-content/uploads/2023/06/Integration-with-Fire-Alarm-and-Video-Surveillance-1.webp",
      "/wp-content/uploads/2023/06/Report-Generation-for-Better-Control.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multiple-Credential-Support-01-4.svg",
      "/wp-content/uploads/2023/06/Multi-Floor-and-User-Control-01.svg",
      "/wp-content/uploads/2023/06/Centralized-Monitoring-and-Control-01-4.svg"
    ],
    "diagrams": []
  },
  "data-centre-access-control-solution": {
    "hero": "/wp-content/uploads/2023/06/Access-Control-for-data-center-Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Access-Control-for-data-center-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/User-wise-Rack-Access.webp",
      "/wp-content/uploads/2023/06/Integration-with-Fire-Alarm-and-Video-Surveillance.webp",
      "/wp-content/uploads/2023/06/Real-time-Alerts-and-Notifications-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Time-Based-Access-01.svg",
      "/wp-content/uploads/2023/06/Higher-Security-01.svg",
      "/wp-content/uploads/2023/06/Centralized-Monitoring-and-Control-01-3.svg",
      "/wp-content/uploads/2023/06/Informative-reports-01.svg",
      "/wp-content/uploads/2023/06/Alarm-01.svg",
      "/wp-content/uploads/2023/06/Secured-Communication-01-4.svg"
    ],
    "diagrams": []
  },
  "video-surveillance-integration-solution": {
    "hero": "/wp-content/uploads/2023/06/Access-Control-1.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Integrated-Security-Management-Solutions-1.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Prevent-Tailgaiting-1.webp",
      "/wp-content/uploads/2023/06/Unified-Software-for-Video-Surveillance-and-Access-Control-1.webp",
      "/wp-content/uploads/2023/06/Accurate-Tracking-During-Emergency-1.webp"
    ],
    "features": [],
    "diagrams": []
  },
  "time-attendance-solution": {
    "hero": "/wp-content/uploads/2023/06/Time-Attendance-Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Time-Attendance-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Comprehensive-Solution-for-Large-.webp",
      "/wp-content/uploads/2023/06/Flexible-Attendance-Policies.webp",
      "/wp-content/uploads/2023/06/Leave-Management.webp",
      "/wp-content/uploads/2023/06/150-Time-Attendance-and-Leave-Reports-NEW.webp",
      "/wp-content/uploads/2023/06/Integration-with-Payroll-and-HRMS-Software.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multiple-Credential-Support-01-5.svg",
      "/wp-content/uploads/2023/06/Shifts-and-Schedules-01.svg",
      "/wp-content/uploads/2023/06/Absenteeism-Policy-01.svg",
      "/wp-content/uploads/2023/06/Centralized-Monitoring-and-Control-01-5.svg",
      "/wp-content/uploads/2023/06/Organizational-Hierarchy-01.svg",
      "/wp-content/uploads/2023/06/Flexible-Holiday-Schedules-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/TAM_Process-Diagram-copy.webp"
    ]
  },
  "cafeteria-management-solution": {
    "hero": "/wp-content/uploads/2023/06/Cafeteria-Solution-Web-Banner-01-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Cafeteria-Solution-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Create-Menu-and-Scheduling-as-per-Requirement.webp",
      "/wp-content/uploads/2023/06/Pre-paid-and-Post-paid-Transactions.webp",
      "/wp-content/uploads/2023/06/Comprehensive-Features-with-COSEC-MIRROR.webp",
      "/wp-content/uploads/2023/06/Informative-Consumption-Reports.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multiple-Credential-Support-01-6.svg",
      "/wp-content/uploads/2023/06/Blocked-Users-01.svg",
      "/wp-content/uploads/2023/06/Third-Party-Software-Integration-01.svg",
      "/wp-content/uploads/2023/06/Customizable-Menu-01.svg",
      "/wp-content/uploads/2023/06/Auto-Recharge_Payment-01.svg",
      "/wp-content/uploads/2023/06/Integration-with-Printer-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/CMM_Process-Diagram-copy.webp"
    ]
  },
  "job-processing-and-costing-solution": {
    "hero": "/wp-content/uploads/2023/06/JPC-Solution_Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/JPC-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Create-Projects-Phases-and-Jobs.webp",
      "/wp-content/uploads/2023/06/User-wise-Job-Allocation.webp",
      "/wp-content/uploads/2023/06/Track-Project-Progress-and-Cost.webp",
      "/wp-content/uploads/2023/06/User-wise-and-Job-wise-Reports.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Real-time-Monitoring-01.svg",
      "/wp-content/uploads/2023/06/Flexible-Job-Assignment-01.svg",
      "/wp-content/uploads/2023/06/Site-Mapping-01.svg",
      "/wp-content/uploads/2023/06/Job-Hours-Based-Payment-Policies-01.svg",
      "/wp-content/uploads/2023/06/Instant-Notifications-01.svg",
      "/wp-content/uploads/2023/06/Payroll-Integration-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/JPC_Process-Diagram-copy.webp"
    ]
  },
  "single-location-access-control-solution": {
    "hero": "/wp-content/uploads/2023/06/Access-Control-for-Single-Location-Web-Banner-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Access-Control-Solution-Overview-01-2-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Efficiently-Designed-Access-Architecture-1.webp",
      "/wp-content/uploads/2023/06/Advanced-Access-Control-Features-for-Sensitive-Areas.webp",
      "/wp-content/uploads/2023/06/Real-time-Alerts-and-Notifications.webp",
      "/wp-content/uploads/2023/06/Higher-Events-Storage-Capacity-and-Redundancies.webp",
      "/wp-content/uploads/2023/06/Third-Party-Reader-Support.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multiple-Credential-Support-01-3.svg",
      "/wp-content/uploads/2023/06/Plug-and-Play-01.svg",
      "/wp-content/uploads/2023/06/Scalable-01.svg",
      "/wp-content/uploads/2023/06/PoE-Connectivity-01-1.svg",
      "/wp-content/uploads/2023/06/Reports-and-Charts-01-3.svg",
      "/wp-content/uploads/2023/06/Secured-Communication-01-3.svg"
    ],
    "diagrams": []
  },
  "visitor-management-solution": {
    "hero": "/wp-content/uploads/2023/06/Visitor-Management-Solution_Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Visitor-Management-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Hassle-free-Visitor-Registration-Process.webp",
      "/wp-content/uploads/2023/06/Control-Visitor-Access-in-Sensitive-Areas.webp",
      "/wp-content/uploads/2023/06/Real-time-Visitor-Tracking-for-Quick-Action.webp",
      "/wp-content/uploads/2023/06/Informative-Visitors-Reports.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multidimensional-Deployment-01.svg",
      "/wp-content/uploads/2023/06/Role-based-Functionality-01.svg",
      "/wp-content/uploads/2023/06/Recurring-Visits-01.svg",
      "/wp-content/uploads/2023/06/Bulk-Invite-01.svg",
      "/wp-content/uploads/2023/06/Time-Based-Access-01-svg.png",
      "/wp-content/uploads/2023/06/Multiple-Checkpoints-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/MOBILE-APPLICATION.webp",
      "/wp-content/uploads/2023/06/WEB-PORTAL-DEPLOYMENT.webp",
      "/wp-content/uploads/2023/06/DESKTOP-APPLICATION-DEPLOYMENT.webp"
    ]
  },
  "contract-workers-management-solution": {
    "hero": "/wp-content/uploads/2023/06/Contract-Workers-Management-Solution_Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Contract-Workers-Management-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Comprehensive-Worker-Profile-and-Pass-Creation.webp",
      "/wp-content/uploads/2023/06/Exclusive-Contractor-Portal.webp",
      "/wp-content/uploads/2023/06/Easy-Work-Order-Management.webp",
      "/wp-content/uploads/2023/06/Easy-Worker-Attendance-Management.webp",
      "/wp-content/uploads/2023/06/Payroll-Integration-and-Informative-Reports.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Easy-Contractor-and-Worker-Profile-Creation-01.svg",
      "/wp-content/uploads/2023/06/Worker-Pass-Creation-01.svg",
      "/wp-content/uploads/2023/06/Worker-Induction-01.svg",
      "/wp-content/uploads/2023/06/Informative-Dashboard-01-1.svg",
      "/wp-content/uploads/2023/06/Workers-Access-Control-and-Time-Attendance-01.svg",
      "/wp-content/uploads/2023/06/Blacklist-Workers-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/CWM_Process-Diagram-copy.webp"
    ]
  },
  "field-visit-management-solution": {
    "hero": "/wp-content/uploads/2023/06/FVM-Solution_Web-Banner-01.png",
    "overviewDiagram": "/wp-content/uploads/2023/06/FVM-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Assign-Schedules-to-Field-Employees.webp",
      "/wp-content/uploads/2023/06/Mobile-Based-Field-Attendance-Marking-and-Tracking.webp",
      "/wp-content/uploads/2023/06/150-Time-Attendance-and-Leave-Reports.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Detailed-Field-Task-Creation-01.svg",
      "/wp-content/uploads/2023/06/Location-Based-Assignment-01.svg",
      "/wp-content/uploads/2023/06/Diverse-Attendance-Policy-01.svg",
      "/wp-content/uploads/2023/06/Real-Time-Alerts-and-Notifications-01.svg",
      "/wp-content/uploads/2023/06/Seamless-Payroll-Integration-01.svg",
      "/wp-content/uploads/2023/06/Transfer-Field-Schedule-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/06/FVM_Process-Diagram-copy.webp"
    ]
  },
  "fixed-media-gateways": {
    "hero": "/wp-content/uploads/2023/10/Fixed-Media-Gateways-Banner.webp",
    "overviewDiagram": "/wp-content/uploads/2023/10/Diagram-1.webp",
    "usps": [
      "/wp-content/uploads/2023/10/Utilize-existing-PBX.webp",
      "/wp-content/uploads/2023/10/Effective-Resource-Utilization.webp",
      "/wp-content/uploads/2023/10/Modular-and-Scalable-Architecture.png",
      "/wp-content/uploads/2023/10/Security.webp",
      "/wp-content/uploads/2023/10/Reliability.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/10/Multi-Network-Connectivity.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/Intelligent-Call-Routing.svg",
      "/wp-content/uploads/2023/06/Secure-Communication.svg"
    ],
    "diagrams": []
  },
  "hybrid-communication-solution": {
    "hero": "/wp-content/uploads/2023/06/Banner-__Hybrid-Communcations-.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Hybrid-Communications-Solutions-Diagram.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Effective-Resource-Utilization.webp",
      "/wp-content/uploads/2023/09/Future-proof-Investment.webp",
      "/wp-content/uploads/2023/09/Stay-Connected.webp",
      "/wp-content/uploads/2023/09/Workforce-Collaboration.webp",
      "/wp-content/uploads/2023/09/Higher-Return-on-Investment.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Hybrid-Connectivity.svg",
      "/wp-content/uploads/2023/06/Intelligent-Call-Routing.svg",
      "/wp-content/uploads/2023/06/Scalable-Architecture.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/Secure-Communication.svg"
    ],
    "diagrams": []
  },
  "universal-media-gateway-solution": {
    "hero": "/wp-content/uploads/2023/06/Banner.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Universal-Media-Gateways-_Solutions-Diagram.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Utilize-existing-PBX.webp",
      "/wp-content/uploads/2023/06/Communication-Convenience-2.webp",
      "/wp-content/uploads/2023/06/Offers-Protocol-Conversion.webp",
      "/wp-content/uploads/2023/06/Streamlined-Management.webp",
      "/wp-content/uploads/2023/06/Higher-Return-on-Investment-3.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/10/Multi-Network-Connectivity.svg",
      "/wp-content/uploads/2023/10/High-Density-Ports.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/Intelligent-Call-Routing.svg",
      "/wp-content/uploads/2023/06/Redundancy-and-Reliability.svg",
      "/wp-content/uploads/2023/06/Secure-Communication.svg"
    ],
    "diagrams": []
  },
  "multi-location-communication-solution": {
    "hero": "/wp-content/uploads/2023/06/Multi-Locations-Banner.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Mobility.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Workforce-Collaboration-2.webp",
      "/wp-content/uploads/2023/06/Centerlized-Managment.webp",
      "/wp-content/uploads/2023/06/Maintain-Business-Continue.webp",
      "/wp-content/uploads/2023/06/Maxize-Saving-Over-Long-Distance-Calls.webp",
      "/wp-content/uploads/2023/06/Optimize-Capex-and-Opex.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Centralized-Communication.svg",
      "/wp-content/uploads/2023/06/Seamless-Collaboration.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/Scalable-Architecture.svg",
      "/wp-content/uploads/2023/06/Redundancy-and-Reliability.svg",
      "/wp-content/uploads/2023/06/Secure-Communication.svg"
    ],
    "diagrams": []
  },
  "business-unified-communication-solution": {
    "hero": "/wp-content/uploads/2023/06/Unified-Communications_Solutions-Diagram__.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Solutions-Diagram.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Communication-Convenience.webp",
      "/wp-content/uploads/2023/06/Networking.webp",
      "/wp-content/uploads/2023/06/Workforce-Collaboration-1.webp",
      "/wp-content/uploads/2023/06/Gain-Business-Analytics.webp",
      "/wp-content/uploads/2023/06/Higher-Return-on-Investment-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Single-Platform-Connectivity.svg",
      "/wp-content/uploads/2023/06/Unified-Messaging.svg",
      "/wp-content/uploads/2023/06/Intelligent-Call-Routing.svg",
      "/wp-content/uploads/2023/06/Integration-with-Third-Party-Devices.svg",
      "/wp-content/uploads/2023/06/Secure-Communication.svg"
    ],
    "diagrams": []
  },
  "cosec-mobile-app-for-attendance-solution": {
    "hero": "/wp-content/uploads/2023/06/Mobile-Application-Page-Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Mobile-Application-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Auto-Attendance-Marking-Via-GPS.webp",
      "/wp-content/uploads/2023/06/Access-Control-Via-QR-Code.webp",
      "/wp-content/uploads/2023/06/Access-Control-Via-Bluetooth.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Access-Control-and-Attendance-Marking-01.svg",
      "/wp-content/uploads/2023/06/View-Attendance-and-Leave-Details-01.svg",
      "/wp-content/uploads/2023/06/Attendance-Correction-01-1.svg",
      "/wp-content/uploads/2023/06/Leave-and-Attendance-Authorization-Request-01.svg",
      "/wp-content/uploads/2023/06/Approve-Leave-and-Attendance-01.svg",
      "/wp-content/uploads/2023/06/Add-Edit-Personal-Details-01.svg"
    ],
    "diagrams": []
  },
  "enterprise-mobility-solution": {
    "hero": "/wp-content/uploads/2023/06/Banner-_Mobility.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/Mobility.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Communication-Convenience-1.webp",
      "/wp-content/uploads/2023/06/Bring-Your-Own-Device.webp",
      "/wp-content/uploads/2023/06/Networking-1.webp",
      "/wp-content/uploads/2023/06/Collaboration-with-Mobile-Workers.webp",
      "/wp-content/uploads/2023/06/Higher-Return-on-Investment-2.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Multi-Device-Support.svg",
      "/wp-content/uploads/2023/06/Unified-Communication-Access.svg",
      "/wp-content/uploads/2023/06/Seamless-Collaboration.svg",
      "/wp-content/uploads/2023/06/Transparent-Communication.svg",
      "/wp-content/uploads/2023/06/Scalable-Architecture.svg"
    ],
    "diagrams": []
  },
  "employee-self-service-solution": {
    "hero": "/wp-content/uploads/2023/06/ESS-Solution-Web-Banner-01-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/06/ESS-Solution-Overview-01-scaled.webp",
    "usps": [
      "/wp-content/uploads/2023/06/Easy-Updation-of-User-profile.webp",
      "/wp-content/uploads/2023/06/Mark-Attendance-Using-Wi-Fi-and-GPS.webp",
      "/wp-content/uploads/2023/06/View-Attendance-and-Leave-Details.webp",
      "/wp-content/uploads/2023/06/Leave-Tour-Application-and-Approval.webp",
      "/wp-content/uploads/2023/06/View-Cafeteria-Visitor-Details-and-Management.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Informative-Dashboard-01.svg",
      "/wp-content/uploads/2023/06/Attendance-Correction-01.svg",
      "/wp-content/uploads/2023/06/Group-Attendance-01.svg",
      "/wp-content/uploads/2023/06/Group-Member-report-01.svg",
      "/wp-content/uploads/2023/06/Message-Board-01.svg",
      "/wp-content/uploads/2023/06/Shift-Roster-01.svg"
    ],
    "diagrams": []
  },
  "enterprise-office-wifi-solution": {
    "hero": "/assets/networking/enterprise-office-wifi.jpg",
    "usps": [
      "/assets/networking/enterprise-office-wifi.jpg",
      "/assets/networking/cloud-managed-sdn.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Perfect for Enterprise & Multi-Site Coverage",
    "scenarioSubtitle": "Deliver seamless roaming, VLAN isolation, and dependable connectivity across indoor and outdoor business environments.",
    "scenarios": NETWORKING_SCENARIOS
  },
  "high-density-campus-wifi-solution": {
    "hero": "/assets/networking/high-density-campus-wifi.jpg",
    "usps": [
      "/assets/networking/high-density-campus-wifi.jpg",
      "/assets/networking/poe-surveillance-switching.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Built for High-Density Campuses & Venues",
    "scenarioSubtitle": "Designed to keep hundreds of concurrent devices connected smoothly across lecture halls, plazas, and shared spaces.",
    "scenarios": NETWORKING_SCENARIOS
  },
  "hospitality-mdu-wifi-solution": {
    "hero": "/assets/networking/hospitality-mdu-wifi.jpg",
    "usps": [
      "/assets/networking/hospitality-mdu-wifi.jpg",
      "/assets/networking/cloud-managed-sdn.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Seamless Coverage Across Guest Rooms & Outdoor Spaces",
    "scenarioSubtitle": "Pair discreet in-room wall-plate APs with weatherproof outdoor units for uninterrupted guest Wi-Fi everywhere on property.",
    "scenarios": NETWORKING_SCENARIOS
  },
  "outdoor-wireless-bridge-solution": {
    "hero": "/assets/networking/outdoor-wifi-coverage.jpg",
    "usps": [
      "/assets/networking/outdoor-wifi-coverage.jpg",
      "/assets/networking/scenario-parking-lot.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Perfect for Outdoor & Outbuilding Wi-Fi Coverage",
    "scenarioSubtitle": "Extend reliable weatherproof wireless coverage and PtP/PtMP bridge links without costly fiber trenching.",
    "scenarios": NETWORKING_SCENARIOS
  },
  "cloud-managed-sdn-networking-solution": {
    "hero": "/assets/networking/cloud-managed-sdn.jpg",
    "usps": [
      "/assets/networking/cloud-managed-sdn.jpg",
      "/assets/networking/enterprise-office-wifi.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Centralized Control Across Every Deployment",
    "scenarioSubtitle": "Monitor, provision, and troubleshoot switches, gateways, and indoor/outdoor access points from a single cloud dashboard.",
    "scenarios": NETWORKING_SCENARIOS
  }
};

export const PRODUCT_MEDIA: Record<string, SubpageMedia> = {
  "cosec-argo-face-door-controllers": {
    "hero": "/wp-content/uploads/2023/07/argo-face-300-front.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Multiple-User-Credential-3.webp",
      "/wp-content/uploads/2023/07/Multiple-Connectivity-Options-5.webp",
      "/wp-content/uploads/2023/07/Higher-User-and-Template-Capacity-5.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Secured-Communication-01.svg",
      "/wp-content/uploads/2023/07/Aesthetic-Look-and-design-icon.svg",
      "/wp-content/uploads/2023/07/Gorilla-Glass-7-icon.svg",
      "/wp-content/uploads/2023/07/Surveillance-grade-Camera-for-Better-Viewability-1.svg",
      "/wp-content/uploads/2023/07/IR-Camera-for-Spoof-Protection.svg",
      "/wp-content/uploads/2023/07/Deep-Learning-Technology-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/COSEC-ARGO-FACE300_Interface-Diagram.webp",
      "/wp-content/uploads/2023/07/COSEC-ARGO-FACE210_Interface-Diagram.webp"
    ]
  },
  "cosec-panel200p-access-control-panel": {
    "hero": "/wp-content/uploads/2023/07/COSEC-PANEL200P.webp",
    "usps": [
      "/wp-content/uploads/2023/07/25-Advanced-Access-Features-1.webp",
      "/wp-content/uploads/2025/02/Multiple-Communication-Options_Feb25-1-1.webp",
      "/wp-content/uploads/2023/07/Higher-Storage-Capacity-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Secured-Communication-01-1.svg",
      "/wp-content/uploads/2023/07/IP-to-Door-01-2.svg",
      "/wp-content/uploads/2023/07/Plug-and-Play-01.svg",
      "/wp-content/uploads/2023/07/Auxiliary-Devices-Interface-01-3.svg",
      "/wp-content/uploads/2023/07/Compact-Design-01-2.svg",
      "/wp-content/uploads/2023/07/Device-Push-Pull-API-01-1.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Standalone-Mode-of-Operation-2.webp",
      "/wp-content/uploads/2023/07/Network-Mode-of-Operation-2.webp"
    ]
  },
  "cosec-atom-access-control-reader": {
    "hero": "/wp-content/uploads/2023/07/COSEC-ATOM-series.png",
    "usps": [
      "/wp-content/uploads/2023/07/Multiple-User-Credentials-3.webp",
      "/wp-content/uploads/2023/07/Convenient-Communication-Options-1-1.webp",
      "/wp-content/uploads/2023/07/Aesthetic-Look-and-Design.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Secured-Communication-01-1.svg",
      "/wp-content/uploads/2023/07/Tamper-Detection-01-1.svg",
      "/wp-content/uploads/2023/07/Weather-Resistance-with-IP65-01-1-1.svg",
      "/wp-content/uploads/2023/07/Vandal-Resistance-with-IK06-01.svg",
      "/wp-content/uploads/2023/07/Superior-Design.svg",
      "/wp-content/uploads/2023/07/Seamless-Access-Control-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architecture-Diagram_ATOM-1.webp"
    ]
  },
  "cosec-vega-door-access-control": {
    "hero": "/wp-content/uploads/2023/07/COSEC-VEGA-FOT.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Multiple-User-Credentials-1.webp",
      "/wp-content/uploads/2023/07/Multiple-Connectivity-Options-3.webp",
      "/wp-content/uploads/2023/07/Higher-User-and-Template-Capacity-4.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Secured-Communication-01.svg",
      "/wp-content/uploads/2023/07/Auxiliary-Devices-Interface-01-2.svg",
      "/wp-content/uploads/2023/07/Tamper-Detection-01-1-1.svg",
      "/wp-content/uploads/2023/07/Pluggable-Card-Reader-Module-01.svg",
      "/wp-content/uploads/2023/07/Weather-Resistance-with-IP65-01-1.svg",
      "/wp-content/uploads/2023/07/SD-Card-Support-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Interface-Diagram_COSEC-VEGA-Series-1.webp",
      "/wp-content/uploads/2023/07/Interface-Diagram_COSEC-VEGA-FOT-1.webp"
    ]
  },
  "cosec-argo-door-access-control": {
    "hero": "/wp-content/uploads/2023/07/COSEC-ARGO-FOX.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Multiple-User-Credentials.webp",
      "/wp-content/uploads/2023/09/Multiple-Connectivity-Options-1.webp",
      "/wp-content/uploads/2023/09/Higher-User-and-Template-Capacity-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Secured-Communication-01.svg",
      "/wp-content/uploads/2023/07/Aesthetic-Look-and-Design-01-1.svg",
      "/wp-content/uploads/2023/07/Tamper-Detection-01-2.svg",
      "/wp-content/uploads/2023/07/Gorilla-Glass-3-1.svg",
      "/wp-content/uploads/2023/07/Vandal-Resistance-with-IK06-1.svg",
      "/wp-content/uploads/2023/07/Weather-Resistance-with-IP65-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Product-Page_Block-7-Image_cosec-argo-1.webp"
    ]
  },
  "cosec-apta-mobile-app": {
    "hero": "/wp-content/uploads/2023/09/COSEC-APTA-1.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Contactless-Attendance-Marking.webp",
      "/wp-content/uploads/2023/09/View-Attendance-and-Leave-Details.webp",
      "/wp-content/uploads/2023/09/Leave-Management-and-Attendance-Correction.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Access-Control-and-Attendance-Marking-01.svg",
      "/wp-content/uploads/2023/09/View-Attendance-and-Leave-Details-01.svg",
      "/wp-content/uploads/2023/09/Add-Edit-Personal-Details-01.svg"
    ],
    "diagrams": []
  },
  "cosec-samay-time-attendance-solution": {
    "hero": "/wp-content/uploads/2023/09/Cosec-samay-img.png",
    "usps": [
      "/wp-content/uploads/2023/09/Live-Dashboard.webp",
      "/wp-content/uploads/2023/09/Organization-Hierarchy.webp",
      "/wp-content/uploads/2023/09/Configurable-Attendance-Policies.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Multiple-Connectivity-01.svg",
      "/wp-content/uploads/2023/09/Manual-Attendance-Correction-01.svg",
      "/wp-content/uploads/2023/09/Auto-Data-Push-01.svg",
      "/wp-content/uploads/2023/09/Access-Control-01-4.svg",
      "/wp-content/uploads/2023/09/Third-Party-Software-Integration-01.svg",
      "/wp-content/uploads/2023/09/Reports-and-Charts-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Solution-Diagram_SAMAY.webp"
    ]
  },
  "cosec-arc-dc200p-door-access-control": {
    "hero": "/wp-content/uploads/2023/07/New-COSEC-ARGO-FACE.png",
    "usps": [
      "/wp-content/uploads/2023/07/Two-Door-Controller-1.webp",
      "/wp-content/uploads/2023/07/Mobile-Based-Access-1.webp",
      "/wp-content/uploads/2023/07/Convenient-Communication-Options-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Secured-Communication-01-1.svg",
      "/wp-content/uploads/2023/07/IP-to-Door-01-2.svg",
      "/wp-content/uploads/2023/07/Power-to-Lock-and-Readers-01-1.svg",
      "/wp-content/uploads/2023/07/Auxiliary-Devices-Interface-01-3.svg",
      "/wp-content/uploads/2023/07/Compact-Design-01-2.svg",
      "/wp-content/uploads/2023/07/Third-Party-Reader-Support-01-1.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Interface-Diagram_COSEC-ARC-DC200P_Jan25.webp",
      "/wp-content/uploads/2023/07/Deployment-Diagram-1_COSEC-ARC-DC200P-2.webp",
      "/wp-content/uploads/2023/07/Deployment-Diagram-2_COSEC-ARC-DC200P-2.webp"
    ]
  },
  "cosec-centra": {
    "hero": "/wp-content/uploads/2023/09/COSEC-CENTRA-New-img.png",
    "usps": [
      "/wp-content/uploads/2023/09/Web-based-Application-Software.webp",
      "/wp-content/uploads/2023/09/Real-time-Monitoring-of-Devices.webp",
      "/wp-content/uploads/2023/09/Modular-and-Scalable-Architecture.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Secured-Communication-01.svg",
      "/wp-content/uploads/2023/09/Easy-Backup-and-Restore-01.svg",
      "/wp-content/uploads/2023/09/Seamless-Integration-01.svg",
      "/wp-content/uploads/2023/09/User-Profile-Creation-01.svg",
      "/wp-content/uploads/2023/09/Automatic-Template-Distribution-01.svg",
      "/wp-content/uploads/2023/09/Auto-Device-Identification-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/ARCHITECTURE-DIAGRAM.webp",
      "/wp-content/uploads/2023/09/User-based-License-Diagram_COSEC-CENTRA.webp"
    ]
  },
  "cosec-path-access-control-reader": {
    "hero": "/wp-content/uploads/2023/09/COSEC-PATH-RDFX.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Multiple-User-Credentials-2.webp",
      "/wp-content/uploads/2023/09/Convenient-Communication-Options-1.webp",
      "/wp-content/uploads/2023/09/Constant-Status-Monitoring.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Secured-Communication-1.svg",
      "/wp-content/uploads/2023/09/Tamper-Detection-1.svg",
      "/wp-content/uploads/2023/09/Weather-Resistance-with-IP65-1.svg",
      "/wp-content/uploads/2023/09/Superior-Design-1.svg",
      "/wp-content/uploads/2023/09/Buzzer.svg",
      "/wp-content/uploads/2023/09/Seamless-Access-Control.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Architecture-Diagram-COSEC-PATH-Reader-Series-1.webp"
    ]
  },
  "cosec-arc-io800-input-output-controller": {
    "hero": "/wp-content/uploads/2023/09/COSEC-ARC-IO800-1.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Higher-Device-Control-Capacity.webp",
      "/wp-content/uploads/2023/09/Input_Output-Linking.webp",
      "/wp-content/uploads/2023/09/Convenient-Communication-Options-2.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Secured-Communication-01-1.svg",
      "/wp-content/uploads/2023/07/IP-to-Door-01-2.svg",
      "/wp-content/uploads/2023/06/elevator-access-control.svg",
      "/wp-content/uploads/2023/07/Auxiliary-Devices-Interface-01-3.svg",
      "/wp-content/uploads/2023/07/Compact-Design-01-2.svg",
      "/wp-content/uploads/2023/09/Higher-Events-Storage-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Interface-Diagram_COSEC-ARC-IO800.webp"
    ]
  },
  "cosec-path-series-door-controllers": {
    "hero": "/wp-content/uploads/2023/09/COSEC-PATH-RDFX.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Multiple-User-Credentials-2.webp",
      "/wp-content/uploads/2023/07/Multiple-Connectivity-Options-4.webp",
      "/wp-content/uploads/2023/07/Higher-User-and-Template-Capacity-3.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/06/Secured-Communication-01.svg",
      "/wp-content/uploads/2023/07/Tamper-Detection-1.svg",
      "/wp-content/uploads/2023/07/Weather-Resistance-with-IP65-1.svg",
      "/wp-content/uploads/2023/07/Superior-Design.svg",
      "/wp-content/uploads/2023/07/Plug-and-Play.svg",
      "/wp-content/uploads/2023/07/Auto-Push-Event-Data.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Interface-Diagram_COSEC-PATH-Series-2.webp"
    ]
  },
  "project-series-bullet-ip-cameras": {
    "hero": "/wp-content/uploads/2023/07/project-bullet-network-cameras.webp",
    "usps": [
      "/wp-content/uploads/2023/07/120dB-True-WDR-in-Matrix-Network-Cameras.webp",
      "/wp-content/uploads/2023/07/Cyber-Secure-Surveillance.webp",
      "/wp-content/uploads/2023/07/Adaptive-Streaming-in-Matrix-Network-Cameras.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Other-Features-3.svg",
      "/wp-content/uploads/2023/07/Edge-Recording-with-512GB-Storage-Support-3.svg",
      "/wp-content/uploads/2023/07/Region-of-Interest-2.svg",
      "/wp-content/uploads/2023/07/Smart-Streaming-to-Minimize-Bandwidth-and-Storage-3.svg",
      "/wp-content/uploads/2023/07/Proactive-Surveillance-with-Intelligent-Video-Analytics-3.svg",
      "/wp-content/uploads/2023/07/Expanded-Field-of-View-for-Superior-Image-Capture.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-4.webp"
    ]
  },
  "cosec-access-control-accessories": {
    "hero": "/wp-content/uploads/2023/09/Power-Supply-with-Battery-Backup-for-COSEC-Door-Controllers.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Pluggable-Card-Reader-Modules-for-Door-Controllers.webp",
      "/wp-content/uploads/2023/09/Battery-Backup-Unit-for-COSEC-VEGA-Series-Door-Controllers.webp"
    ],
    "features": [],
    "diagrams": []
  },
  "project-series-dome-ip-cameras": {
    "hero": "/wp-content/uploads/2023/07/Dome_Cam_01.webp",
    "usps": [
      "/wp-content/uploads/2023/07/120dB-True-WDR-in-Matrix-Network-Cameras.webp",
      "/wp-content/uploads/2023/07/Cyber-Secure-Surveillance-1.webp",
      "/wp-content/uploads/2023/07/Adaptive-Streaming-in-Matrix-Network-Cameras.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Varied-Specifications-for-Diverse-Surveillance-Needs.svg",
      "/wp-content/uploads/2023/07/Edge-Recording-with-512GB-Storage-Support-2.svg",
      "/wp-content/uploads/2023/07/Region-of-Interest-1-1.svg",
      "/wp-content/uploads/2023/07/Smart-Streaming-to-Minimize-Bandwidth-and-Storage-2.svg",
      "/wp-content/uploads/2023/07/Proactive-Surveillance-with-Intelligent-Video-Analytics-3.svg",
      "/wp-content/uploads/2023/07/Expanded-Field-of-View-for-Superior-Image-Capture.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-8.webp"
    ]
  },
  "mini-dome-ip-cameras": {
    "hero": "/wp-content/uploads/2023/07/Dome_Cam_02.webp",
    "usps": [
      "/wp-content/uploads/2023/07/120dB-True-WDR-in-Matrix-Network-Cameras.webp",
      "/wp-content/uploads/2023/07/Cyber-Secure-Surveillance-1.webp",
      "/wp-content/uploads/2023/07/Adaptive-Streaming-in-Matrix-Network-Cameras.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Varied-Specifications-for-Diverse-Surveillance-Needs-1.svg",
      "/wp-content/uploads/2023/07/Edge-Recording-with-512GB-Storage-Support-3.svg",
      "/wp-content/uploads/2023/07/Region-of-Interest-1-1.svg",
      "/wp-content/uploads/2023/07/Smart-Streaming-to-Minimize-Bandwidth-and-Storage.svg",
      "/wp-content/uploads/2023/07/Proactive-Surveillance-with-Intelligent-Video-Analytics-1.svg",
      "/wp-content/uploads/2023/07/Expanded-Field-of-View-for-Superior-Image-Capture.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-2-2.webp"
    ]
  },
  "ptz-camera": {
    "hero": "/wp-content/uploads/2023/07/2MP-33x-_03-1.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Matrix-SATATYA-PTZ2040P-with-Unmatched-Zoom-Capabilities-1.png",
      "/wp-content/uploads/2023/07/Cyber-Secure-Surveillance.webp",
      "/wp-content/uploads/2023/07/CCTV-Cameras-with-Revolutionary-Night-Performance-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Automatic-Patroling.svg",
      "/wp-content/uploads/2023/07/Discreet-Surveillance-PTZ-Cameras-with-1.svg",
      "/wp-content/uploads/2023/07/Intelligent-Video-Analytics-for-Proactive-Video-Surveillance-1.svg",
      "/wp-content/uploads/2023/07/512GB-Storage-Support.svg",
      "/wp-content/uploads/2023/07/Enhanced-Monitoring-Recording-and-Streaming-With-Quad-Stream-Support-4.svg",
      "/wp-content/uploads/2023/09/Maximize-Storage-Capacity-with-H.265-Video-Compression.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/PTZ2040P-PTZ5040P-Architecture-Digram.webp"
    ]
  },
  "ruggedized-network-cameras": {
    "hero": "/wp-content/uploads/2023/07/Ruggedised-Camera-Img-3.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Sturdy-Ruggedized-CCTV-Camera-with-Compact-Design-1.webp",
      "/wp-content/uploads/2023/07/High-quality-Images-with-RuggedizedCameras.webp",
      "/wp-content/uploads/2023/07/Complies-with-International-Standards-for-Electronic-Equipment-on-Rolling-Stock-and-ITS-2.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Varied-Specifications-for-Diverse-Surveillance-Needs-1.svg",
      "/wp-content/uploads/2023/07/Data-Secure-Surveillance-2.svg",
      "/wp-content/uploads/2023/07/Region-of-Interest-1.svg",
      "/wp-content/uploads/2023/07/Proactive-Surveillance-with-Intelligent-Video-Analytics-4.svg",
      "/wp-content/uploads/2023/07/Optimized-Storage-Space-1.svg",
      "/wp-content/uploads/2023/07/Extra-Wide-Angle-Field-of-View-1.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-4-1.webp"
    ]
  },
  "turret-network-cameras": {
    "hero": "/wp-content/uploads/2023/09/Turret-Img-1.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Turret-Network-Cameras-and-All-Color-Cameras.webp",
      "/wp-content/uploads/2023/07/UPS_New_01_Updated_New-1.webp",
      "/wp-content/uploads/2023/07/001-2.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Varied-Specifications-for-Diverse-Surveillance-Needs.svg",
      "/wp-content/uploads/2023/09/Adaptive-Streaming-for-Storage-and-Bandwidth-Efficiency.svg",
      "/wp-content/uploads/2023/07/Aluminium-Icon.svg",
      "/wp-content/uploads/2023/09/Smart-Streaming-to-Minimize-Bandwidth-and-Storage.svg",
      "/wp-content/uploads/2023/09/120dB-True-WDR-With-for-Balanced-Images.svg",
      "/wp-content/uploads/2023/09/Proactive-Surveillance-with-Intelligent-Video-Analytics.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram_update_.webp"
    ]
  },
  "satatya-samas-video-management-system": {
    "hero": "/wp-content/uploads/2023/07/video-management-system.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Matrix-VMS-STQC-Product-USP.png",
      "/wp-content/uploads/2023/09/Centralized-Monitoring-2-1.webp",
      "/wp-content/uploads/2023/09/Emap-Monitoring-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Highly-Scalable-Video-Management-Software-for-Enterprises.svg",
      "/wp-content/uploads/2023/09/Interoperable-Video-Surveillance-Solution.svg",
      "/wp-content/uploads/2023/09/Integrated-Video-Management-System.svg",
      "/wp-content/uploads/2023/09/Proactive-Surveillance-with-Intelligent-Video-Analytics-1.svg",
      "/wp-content/uploads/2023/09/Real-time-Alerts-and-Instant-Notifications.svg",
      "/wp-content/uploads/2023/09/Quick-Investigation-with-Day-Highlight-Summary-and-Time-Lapse.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Integration-Diagram.webp",
      "/wp-content/uploads/2023/09/Architure-Diagram-4-1.webp",
      "/wp-content/uploads/2023/09/Licensing-Structure-1.webp"
    ]
  },
  "matrix-satatya-enterprise-nvr": {
    "hero": "/wp-content/uploads/2024/04/VMSP-1.webp",
    "usps": [
      "/wp-content/uploads/2024/04/NVRs-with-Enterprise-Class-Hardware-and-Software.webp",
      "/wp-content/uploads/2024/04/NVRs-Preloaded-with-Video-Management-Software.webp",
      "/wp-content/uploads/2024/04/Redundant-Recording-Network-Storage-and-Power-Supply.webp"
    ],
    "features": [
      "/wp-content/uploads/2024/01/Interoperability.svg",
      "/wp-content/uploads/2024/01/Powerful-Performance.svg",
      "/wp-content/uploads/2024/01/Efficient-Site-Management.svg",
      "/wp-content/uploads/2024/01/Intelligent-Video-Analytics_.svg",
      "/wp-content/uploads/2024/01/Ease-of-Installation.svg",
      "/wp-content/uploads/2024/01/Seamless-Integration.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2024/04/VMSP2020XCTP-ARCHITECTURE-DIAGRAM.webp",
      "/wp-content/uploads/2024/04/VMSP3020XCTP-ARCHITECTURE-DIAGRAM.webp",
      "/wp-content/uploads/2024/04/VMSP4020XCTP-ARCHITECTURE-DIAGRAM.webp"
    ]
  },
  "satatya-network-video-recorders": {
    "hero": "/wp-content/uploads/2023/09/New-One_Updated-1.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Centralized-Monitoring-and-Surveillance.webp",
      "/wp-content/uploads/2023/09/USP4-1.webp",
      "/wp-content/uploads/2023/09/Compact-NVRXS-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Camera-Initiation.svg",
      "/wp-content/uploads/2023/09/Optimized-Storage-with-Adaptive-and-Smart-Recording-2.svg",
      "/wp-content/uploads/2023/09/Camera-wise-Recording-and-Retention-1.svg",
      "/wp-content/uploads/2023/09/Inbuilt-DHCP-Server.svg",
      "/wp-content/uploads/2023/09/Instant-Calling-from-Mobile-App.svg",
      "/wp-content/uploads/2023/09/Device-Login-Using-Matrix-DNS-Server.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Network-video-recorder-xs-architecture-diagram.webp",
      "/wp-content/uploads/2023/09/Network-video-recorder-X-architecture-diagram.webp"
    ]
  },
  "cosec-vyom": {
    "hero": "/wp-content/uploads/2023/09/COSEC-ARGO-FACE.png",
    "usps": [
      "/wp-content/uploads/2023/09/Scalability.webp",
      "/wp-content/uploads/2023/09/Real-Time-and-Easy-Accessibility.webp",
      "/wp-content/uploads/2023/09/Ease-of-Use.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Secured-Communication-01-1.svg",
      "/wp-content/uploads/2023/09/GDPR-img-new-1-1.png",
      "/wp-content/uploads/2023/09/Multi-Level-Data-Encryption-01.svg",
      "/wp-content/uploads/2023/09/Higher-Uptime-01.svg",
      "/wp-content/uploads/2023/09/Server-free-Solution-01.svg",
      "/wp-content/uploads/2023/09/Access-Anywhere-01.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/ARCHITECTURE-DIAGRAM-2.webp",
      "/wp-content/uploads/2023/09/PUNCH-DATA-FLOW-1.webp",
      "/wp-content/uploads/2023/09/BUSINESS-MODEL-1.webp"
    ]
  },
  "simado-gfx11-gsm-fct-gateway": {
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "mini-bullet-ip-cameras": {
    "hero": "/wp-content/uploads/2023/07/Mini-Bullet-Img-4.webp",
    "usps": [
      "/wp-content/uploads/2023/07/120dB-True-WDR-in-Matrix-Network-Cameras.webp",
      "/wp-content/uploads/2023/07/Cyber-Secure-Surveillance.webp",
      "/wp-content/uploads/2023/07/Adaptive-Streaming-in-Matrix-Network-Cameras.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Other-Features-1.svg",
      "/wp-content/uploads/2023/07/Data-Secure-Surveillance.svg",
      "/wp-content/uploads/2023/07/Edge-Recording-with-512GB-Storage-Support-1.svg",
      "/wp-content/uploads/2023/07/Smart-Streaming-to-Minimize-Bandwidth-and-Storage.svg",
      "/wp-content/uploads/2023/07/Proactive-Surveillance-with-Intelligent-Video-Analytics-1.svg",
      "/wp-content/uploads/2023/07/Expanded-Field-of-View-for-Superior-Image-Capture.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-1-5.webp"
    ]
  },
  "setu-vfxth-voip-fxo-fxs-gateway": {
    "hero": "/wp-content/uploads/2023/09/SETU-VFXTH_0024_SIDE.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Next-generation-Conveyance-Facilities.webp",
      "/wp-content/uploads/2023/07/Secure-Communication-Bridging.webp",
      "/wp-content/uploads/2023/07/T069-Auto-Configuration.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Auto-PSTN-Fallback-for-Assured-Connectivity.svg",
      "/wp-content/uploads/2023/09/Built-in-PBX-Functionality.svg",
      "/wp-content/uploads/2023/09/Hotline-Extension-Setting-1.svg",
      "/wp-content/uploads/2023/09/Digest-Authentication.svg",
      "/wp-content/uploads/2023/09/Automatic-Number-Translation.svg",
      "/wp-content/uploads/2023/09/Call-Detail-Record.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure.webp"
    ]
  },
  "satatya-network-ptz-controller": {
    "hero": "/wp-content/uploads/2024/04/Intuitive-Control-for-Precise-Camera-Monitoring_Matrix-PTZ-Controller-.webp",
    "usps": [
      "/wp-content/uploads/2024/04/Intuitive-Control-for-Precise-Camera-Monitoring_Matrix-PTZ-Controller-.webp",
      "/wp-content/uploads/2024/04/Versatile-Connectivity-Options-_Matrix-PTZ-Controller.webp",
      "/wp-content/uploads/2024/04/Easy-Integration-and-Configuration-.webp"
    ],
    "features": [],
    "diagrams": []
  },
  "setu-vfx-voip-fxo-fxs-gateway": {
    "hero": "/wp-content/uploads/2023/09/SETU-VFX-_404_side.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Peer-to-peer-Calls.webp",
      "/wp-content/uploads/2023/07/Auto-PSTN-Fallback-02.webp",
      "/wp-content/uploads/2023/07/TR-069-Auto-Configuration.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Built-in-PBX-Functionality-1.svg",
      "/wp-content/uploads/2023/09/Hotline-Extension-Setting-1.svg",
      "/wp-content/uploads/2023/09/Digest-Authentication-1.svg",
      "/wp-content/uploads/2023/09/Automatic-Number-Translation-1.svg",
      "/wp-content/uploads/2023/09/Call-Detail-Record-1.svg",
      "/wp-content/uploads/2023/09/CLI-Display-1.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-1.webp"
    ]
  },
  "setu-vtep-voip-pri-gateway": {
    "hero": "/wp-content/uploads/2023/09/Setu-Vtep-_1P_02.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Trunks-Supported.webp",
      "/wp-content/uploads/2023/07/Intuitive-and-Easy-Web-GUI.webp",
      "/wp-content/uploads/2023/07/Least-Cost-Routing-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/120-SImultaneous-Calls.svg",
      "/wp-content/uploads/2023/09/Least-Cost-Routing.svg",
      "/wp-content/uploads/2023/09/PIN-Authentication.svg",
      "/wp-content/uploads/2023/09/Automatic-Number-Translation-2.svg",
      "/wp-content/uploads/2023/09/Call-Detail-Record-2.svg",
      "/wp-content/uploads/2023/09/Dynamic-DNS.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-3.webp"
    ]
  },
  "sarvam-universal-media-gateway": {
    "hero": "/wp-content/uploads/2023/07/Thumbnail-_02.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Users-7.webp",
      "/wp-content/uploads/2023/07/Universal-Connectivity.webp",
      "/wp-content/uploads/2023/07/Universal-Design-Architecture-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Detailed-Records-of-1200-Calls.svg",
      "/wp-content/uploads/2023/07/Call-Hold.svg",
      "/wp-content/uploads/2023/07/Call-Toggle.svg",
      "/wp-content/uploads/2023/09/SNMP-Monitoring-2.svg",
      "/wp-content/uploads/2023/09/Supports-SRTP-for-Secure-Transmission-Over-SI.svg",
      "/wp-content/uploads/2023/09/Network-and-BTS-Locking.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Architure-Diagram-3.webp"
    ]
  },
  "visionpro-soho-pbx-system": {
    "hero": "/wp-content/uploads/2023/07/VISIONPRO206-1-1.webp",
    "usps": [
      "/wp-content/uploads/2023/07/40-Call-Management-Features__3rd-1.webp",
      "/wp-content/uploads/2023/07/Power-Fail-updated-1.png",
      "/wp-content/uploads/2023/07/Live-Call-Supervision_updated_Updated1_02.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Allowed-and-Denied-List-1.svg",
      "/wp-content/uploads/2023/07/Least-Cost-Routing-1.svg",
      "/wp-content/uploads/2023/07/Auto-attendant-3.svg",
      "/wp-content/uploads/2023/07/3-participant-Conference-1.svg",
      "/wp-content/uploads/2023/07/Auto-Call-Back-1.svg",
      "/wp-content/uploads/2023/07/100-Non-blocking.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-1-6.webp"
    ]
  },
  "eternity-nenx-ip-pbx-system": {
    "hero": "/wp-content/uploads/2023/07/ETERNITY-NENXIP50-8.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Users-1-1-1.webp",
      "/wp-content/uploads/2023/07/Universal-Network-Connectivity-4.webp",
      "/wp-content/uploads/2023/07/LDAP-Client-Support_updated.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/50-IP-Users-1.svg",
      "/wp-content/uploads/2023/07/Detailed-Records-of-12000-Calls-3.svg",
      "/wp-content/uploads/2023/07/2-GSM-3G-4G-Ports-1.svg",
      "/wp-content/uploads/2023/07/Scheduled-Backup-1.svg",
      "/wp-content/uploads/2023/07/Auto-attendant-5.svg",
      "/wp-content/uploads/2023/07/COSEC-Integration-4.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram_Updated-1-1.webp"
    ]
  },
  "eternity-penx-hybrid-ip-pbx": {
    "hero": "/wp-content/uploads/2023/07/ETERNITY-PENX-Hybrid-IP-PBX.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Users-2-1.webp",
      "/wp-content/uploads/2023/07/Universal-Network-Connectivity-1-1.webp",
      "/wp-content/uploads/2023/07/LDAP-Client-Support_updated-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/100-IP-Users-1.svg",
      "/wp-content/uploads/2023/07/Call-Budget-on-Trunk-1.svg",
      "/wp-content/uploads/2023/07/Call-Back-on-Trunk-1.svg",
      "/wp-content/uploads/2023/07/Auto-attendant-4.svg",
      "/wp-content/uploads/2023/07/COSEC-Integration-3.svg",
      "/wp-content/uploads/2023/07/Dynamic-DNS-2.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Eternity-PENX-Application-Diagram.webp"
    ]
  },
  "sarvam-unified-communication-server": {
    "hero": "/wp-content/uploads/2023/07/Thumbnail-_01.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Ports-and-Users-3-1.webp",
      "/wp-content/uploads/2023/09/UC-Server-For-10-to-2000-UC-Users-1.webp",
      "/wp-content/uploads/2023/09/Simple-Administration-and-Management.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Voice-Mail-System-with-Scalable-Capacity-Up-to-2170-Hours-64-GB.svg",
      "/wp-content/uploads/2023/09/Attend-Up-to-64-Calls-Simultaneously.svg",
      "/wp-content/uploads/2023/09/Mobile-Extension-through-GSM-3G-4G.svg",
      "/wp-content/uploads/2023/09/On-site-and-Off-site-Mobility.svg",
      "/wp-content/uploads/2023/09/Application-for-Android-iOS-and-Windows-based-PC.svg",
      "/wp-content/uploads/2023/09/Email-to-SMS.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Architure-2-1.webp"
    ]
  },
  "eternity-genx-ip-pbx-system": {
    "hero": "/wp-content/uploads/2023/07/ETERNITY-GENX.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Users-6-1.webp",
      "/wp-content/uploads/2023/07/Universal-Network-Connectivity-3-1.webp",
      "/wp-content/uploads/2023/07/Unified-Services-for-Mobility.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Conference-Grouping-of-Up-to-62-Participants.svg",
      "/wp-content/uploads/2023/07/Call-Detail-Recording-of-Up-to-2000-Calls.svg",
      "/wp-content/uploads/2023/07/Global-Directory-Integration.svg",
      "/wp-content/uploads/2023/07/Auto-attendant-6.svg",
      "/wp-content/uploads/2023/07/COSEC-Integration-5.svg",
      "/wp-content/uploads/2023/07/Flexibility-to-Scale-Up-to-1335-Users.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-5-1.webp"
    ]
  },
  "prasar-ip-pbx-server": {
    "hero": "/wp-content/uploads/2023/07/PRASAR-UCS-SPARK200.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Users-2-1.webp",
      "/wp-content/uploads/2023/07/Futuristic-Conferencing.webp",
      "/wp-content/uploads/2023/07/Scalability.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/Up-to-99-SIP-Trunks.svg",
      "/wp-content/uploads/2023/07/Corporate-Directory-Integration.svg",
      "/wp-content/uploads/2023/07/Multi-lingual-IVR.svg",
      "/wp-content/uploads/2023/07/Presence-Sharing.svg",
      "/wp-content/uploads/2023/07/Unified-Messaging.svg",
      "/wp-content/uploads/2023/07/Redundant-Power-Supply-Port.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram-3-2.webp"
    ]
  },
  "eternity-hybrid-ip-pbx-system": {
    "hero": "/wp-content/uploads/2023/09/MENX-AC__03.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Ports-and-Users-5-1.webp",
      "/wp-content/uploads/2023/07/Universal-Network-Connectivity-2-1.webp",
      "/wp-content/uploads/2023/09/Hot-Swappable-cards.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/21-Participants-in-Single-Conferencing.svg",
      "/wp-content/uploads/2023/09/15-Three-participant-Conference.svg",
      "/wp-content/uploads/2023/09/Call-Detail-Recording-of-Up-to-1200-Calls.svg",
      "/wp-content/uploads/2023/09/Flexibility-to-Scale-Up-to-3296-Users.svg",
      "/wp-content/uploads/2023/09/Presence-Sharing.svg",
      "/wp-content/uploads/2023/09/Unified-Services-for-Mobility.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/09/Architure.webp"
    ]
  },
  "sparsh-vp210-voice-ip-phone": {
    "hero": "/wp-content/uploads/2023/07/50-Next-gen-Call-Amenities-1.webp",
    "usps": [
      "/wp-content/uploads/2023/07/50-Next-gen-Call-Amenities-1.webp",
      "/wp-content/uploads/2023/07/Easy-and-Secure-Communications-1.webp",
      "/wp-content/uploads/2023/07/World-class-Integration-and-Interoperability-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/128-x-64-Graphical-LCD.svg",
      "/wp-content/uploads/2023/07/Intuitive-User-Interface-with-Icon.svg",
      "/wp-content/uploads/2023/07/Power-on-Ethernet-IEEE-802.3af-1.svg",
      "/wp-content/uploads/2023/07/4-Context-sensitive-Keys.svg",
      "/wp-content/uploads/2023/07/3-Feature-Keys-and-Fixed-Function-Keys.svg",
      "/wp-content/uploads/2023/07/Adjustable-Desk-Mount.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/SPARSH-VP210-Interface-Diagram_Updated-1.webp"
    ]
  },
  "sparsh-vp510e-ip-phone": {
    "hero": "/wp-content/uploads/2023/07/Next-gen-Call-Amenities-1.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Next-gen-Call-Amenities-1.webp",
      "/wp-content/uploads/2023/07/Enhanced-Network-Security-and-Structure-1.webp",
      "/wp-content/uploads/2023/07/Redefined-Call-Management-and-Mobility-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/240-x-64-Graphical-LCD-with-Backlit.svg",
      "/wp-content/uploads/2023/07/Telecom-Icon.svg",
      "/wp-content/uploads/2023/07/Built-in-16-DSS-Keys-for-Feature-Line-and-Extension-1.svg",
      "/wp-content/uploads/2023/07/Power-on-Ethernet-IEEE-802.3af-1.svg",
      "/wp-content/uploads/2023/07/4-Context-sensitive-Keys.svg",
      "/wp-content/uploads/2023/07/Alphanumeric-Dial-Pad-Keys-1.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/SPARSH-VP510E-Interface-Diagram_Updated-1.webp"
    ]
  },
  "eon510-phone": {
    "hero": "/wp-content/uploads/2023/07/Redefined-Call-Management-and-Mobility-3.webp",
    "usps": [
      "/wp-content/uploads/2023/07/Next-gen-Call-Amenities-3.webp",
      "/wp-content/uploads/2023/07/Redefined-Call-Management-and-Mobility-3.webp",
      "/wp-content/uploads/2023/07/Attractive-Display-and-User-Interface-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/07/240x64-Pixels-LCD-1.svg",
      "/wp-content/uploads/2023/07/Built-in-16-DSS-Keys-for-Feature-Line-and-Extension-1.svg",
      "/wp-content/uploads/2023/07/Fixed-Function-Keys-without-LED-.svg",
      "/wp-content/uploads/2023/07/4-Context-sensitive-Keys.svg",
      "/wp-content/uploads/2023/07/Message-Wait-and-Ringer-Lamp-1.svg",
      "/wp-content/uploads/2023/07/Adjustable-Desk-Mount.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2023/07/Architure-Diagram_Updated-1.webp"
    ]
  },
  "anant-ip-pbx-server-application": {
    "hero": "/wp-content/uploads/2022/09/Our-Solutions_ANANT.jpg",
    "usps": [
      "/wp-content/uploads/2022/09/Ports-and-Users-4.webp",
      "/wp-content/uploads/2022/09/Futuristic-Conferencing-1.webp",
      "/wp-content/uploads/2022/09/Hardware-Independence-1.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/Active-standby-Redundancy.svg",
      "/wp-content/uploads/2023/09/Mobility.svg",
      "/wp-content/uploads/2023/09/Auto-Sign-in-for-Softphone.svg",
      "/wp-content/uploads/2023/09/LDAP-Client-Support.svg",
      "/wp-content/uploads/2023/09/Integration-with-VoIP-Gateways.svg",
      "/wp-content/uploads/2023/09/Auto-Sync-Configuration.svg"
    ],
    "diagrams": [
      "/wp-content/uploads/2022/09/Centralized-Hybrid-Deployment.webp",
      "/wp-content/uploads/2022/09/Centralized-IP-Deployment.webp"
    ]
  },
  "simado-gfx44-gsm-fxs-gateway": {
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "varta-softphone": {
    "hero": "/wp-content/uploads/2023/09/USP03_01.webp",
    "usps": [
      "/wp-content/uploads/2023/09/Interface-with-major-interfaces.webp",
      "/wp-content/uploads/2023/09/USP04.webp",
      "/wp-content/uploads/2023/09/USP03_01.webp"
    ],
    "features": [
      "/wp-content/uploads/2023/09/1000-DSS-and-600-BLF-Keys.svg",
      "/wp-content/uploads/2023/09/Corporate-Directory-Integration.svg",
      "/wp-content/uploads/2023/09/Presence-Sharing-1.svg",
      "/wp-content/uploads/2023/09/Call-Management.svg",
      "/wp-content/uploads/2023/09/Drag-and-Drop-Conference.svg",
      "/wp-content/uploads/2023/09/Contact-Grouping.svg"
    ],
    "diagrams": []
  },
  "wifi7-ceiling-mount-access-points": {
    "hero": "/assets/networking/enterprise-office-wifi.jpg",
    "usps": [
      "/assets/networking/enterprise-office-wifi.jpg",
      "/assets/networking/cloud-managed-sdn.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Ideal Deployment Environments",
    "scenarios": NETWORKING_SCENARIOS
  },
  "in-wall-plate-wifi-access-points": {
    "hero": "/assets/networking/hospitality-mdu-wifi.jpg",
    "usps": [
      "/assets/networking/hospitality-mdu-wifi.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Ideal Deployment Environments",
    "scenarios": NETWORKING_SCENARIOS
  },
  "outdoor-wifi-and-wireless-bridges": {
    "hero": "/assets/networking/outdoor-wifi-coverage.jpg",
    "usps": [
      "/assets/networking/outdoor-wifi-coverage.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Perfect for Outbuilding Wi-Fi Coverage",
    "scenarioSubtitle": "Omnidirectional weatherproof wireless coverage engineered for resorts, business parks, estates, parking lots, and warehouses.",
    "scenarios": NETWORKING_SCENARIOS
  },
  "managed-poe-network-switches": {
    "hero": "/assets/networking/poe-surveillance-switching.jpg",
    "usps": [
      "/assets/networking/poe-surveillance-switching.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Ideal Deployment Environments",
    "scenarios": NETWORKING_SCENARIOS
  },
  "multi-wan-vpn-security-gateways": {
    "hero": "/assets/networking/cloud-managed-sdn.jpg",
    "usps": [
      "/assets/networking/scenario-business-park.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Ideal Deployment Environments",
    "scenarios": NETWORKING_SCENARIOS
  },
  "sdn-cloud-and-hardware-controllers": {
    "hero": "/assets/networking/cloud-managed-sdn.jpg",
    "usps": [
      "/assets/networking/cloud-managed-sdn.jpg"
    ],
    "features": [],
    "diagrams": [],
    "scenarioHeading": "Ideal Deployment Environments",
    "scenarios": NETWORKING_SCENARIOS
  }
};

export const INDUSTRY_MEDIA: Record<string, SubpageMedia> = {
  "railway": {
    "hero": "/wp-content/uploads/2023/10/Banner.png",
    "overviewDiagram": "/wp-content/uploads/2023/10/Architure-Diagram-New-One.png",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "manufacturing": {
    "hero": "/wp-content/uploads/2023/10/Manufacturing-Banner.webp",
    "overviewDiagram": "/wp-content/uploads/2023/10/Manufacturing-Solutions-Diagram.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "retail": {
    "hero": "/wp-content/uploads/2023/07/Matrix-Solutions-for-Retail.webp",
    "overviewDiagram": "/wp-content/uploads/2023/07/Matrix-Solution-Overview-for-Retail.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "hospitality": {
    "hero": "/wp-content/uploads/2023/10/Hospitality_Industry-Page-Banner-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/10/Hospitality_Industry-Page-Solution-Overview.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "power": {
    "hero": "/wp-content/uploads/2023/10/Power_Industry-Page-Banner-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/10/Power_Industry-Page-Solution-Overview.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "defence": {
    "hero": "/wp-content/uploads/2023/07/Matrix-Solution-Overview-for-Defense-Industry.webp",
    "overviewDiagram": "/wp-content/uploads/2023/07/Matrix-Solutions-for-Defense-Industry-Overview.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "healthcare": {
    "hero": "/wp-content/uploads/2023/07/Matrix-Solutions-for-Healthcare-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/07/Matrix-Solution-Overview-for-Healthcare-scaled.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "call-center": {
    "hero": "/wp-content/uploads/2023/10/Call-Center-Industry.webp",
    "overviewDiagram": "/wp-content/uploads/2023/10/Call-Center.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "bfsi": {
    "hero": "/wp-content/uploads/2023/07/Matrix-Solutions-for-BFSI-scaled.webp",
    "overviewDiagram": "/wp-content/uploads/2023/07/Matrix-Solution-Overview-for-BFSI-scaled.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  },
  "education": {
    "hero": "/wp-content/uploads/2023/10/Education-Banner.webp",
    "overviewDiagram": "/wp-content/uploads/2023/10/Educations-Solutions-Diagram.webp",
    "usps": [],
    "features": [],
    "diagrams": []
  }
};

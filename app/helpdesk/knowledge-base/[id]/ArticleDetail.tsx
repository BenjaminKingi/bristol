
'use client';

import { useState } from 'react';
import Link from 'next/link';
import StaffHeader from '../../../components/StaffHeader';

interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  views: number;
  helpful: number;
  notHelpful: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  lastUpdated: string;
  estimatedTime: string;
}

export default function ArticleDetail({ productId }: { productId: string }) {
  const [isHelpful, setIsHelpful] = useState<boolean | null>(null);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Mock article data
  const articles: Record<string, Article> = {
    '1': {
      id: '1',
      title: 'How to Reset Your Computer Password',
      content: `
        <h2>Overview</h2>
        <p>This guide will help you reset your computer password when you're unable to log in to your workstation.</p>
        
        <h2>Before You Start</h2>
        <ul>
          <li>Make sure you have your employee ID ready</li>
          <li>Ensure you're at your assigned workstation</li>
          <li>Have your department supervisor's contact information available</li>
        </ul>
        
        <h2>Step-by-Step Instructions</h2>
        
        <h3>Method 1: Self-Service Password Reset</h3>
        <ol>
          <li>On the login screen, click "Forgot Password" link</li>
          <li>Enter your employee ID in the field provided</li>
          <li>Answer the security questions you set up during account creation</li>
          <li>Enter your new password (must meet complexity requirements)</li>
          <li>Confirm your new password</li>
          <li>Click "Reset Password" to complete the process</li>
        </ol>
        
        <h3>Method 2: Contact IT Support</h3>
        <p>If the self-service option doesn't work:</p>
        <ol>
          <li>Call IT Support at extension 2200</li>
          <li>Provide your employee ID and department</li>
          <li>Verify your identity with the support technician</li>
          <li>Follow the technician's instructions for temporary password</li>
          <li>Change the temporary password on first login</li>
        </ol>
        
        <h2>Password Requirements</h2>
        <p>Your new password must meet the following criteria:</p>
        <ul>
          <li>At least 8 characters long</li>
          <li>Contains at least one uppercase letter</li>
          <li>Contains at least one lowercase letter</li>
          <li>Contains at least one number</li>
          <li>Contains at least one special character (!@#$%^&*)</li>
          <li>Cannot be the same as your last 5 passwords</li>
        </ul>
        
        <h2>Troubleshooting</h2>
        <p><strong>Problem:</strong> Security questions not working</p>
        <p><strong>Solution:</strong> Contact IT Support directly for manual verification</p>
        
        <p><strong>Problem:</strong> New password not accepted</p>
        <p><strong>Solution:</strong> Ensure password meets all complexity requirements listed above</p>
        
        <h2>Prevention Tips</h2>
        <ul>
          <li>Write down password hints (not the actual password) in a secure location</li>
          <li>Update your security questions if your personal information changes</li>
          <li>Consider using a password manager approved by IT</li>
          <li>Change your password every 90 days as required by policy</li>
        </ul>
      `,
      category: 'IT Support',
      tags: ['password', 'login', 'security', 'account'],
      views: 1247,
      helpful: 89,
      notHelpful: 12,
      difficulty: 'Easy',
      lastUpdated: '2024-01-10',
      estimatedTime: '5 minutes'
    },
    '2': {
      id: '2',
      title: 'Printer Troubleshooting Guide',
      content: `
        <h2>Common Printer Issues and Solutions</h2>
        <p>This comprehensive guide covers the most common printer problems and their solutions.</p>
        
        <h2>Issue 1: Printer Not Responding</h2>
        <h3>Symptoms:</h3>
        <ul>
          <li>Print jobs stuck in queue</li>
          <li>Printer shows offline status</li>
          <li>No response when trying to print</li>
        </ul>
        
        <h3>Solutions:</h3>
        <ol>
          <li>Check if printer is powered on and connected</li>
          <li>Restart the printer by turning it off for 30 seconds</li>
          <li>Clear the print queue on your computer</li>
          <li>Restart the print spooler service</li>
          <li>Check network connection if using network printer</li>
        </ol>
        
        <h2>Issue 2: Poor Print Quality</h2>
        <h3>Symptoms:</h3>
        <ul>
          <li>Faded or light printing</li>
          <li>Streaks or lines on printed pages</li>
          <li>Smudged or blurry text</li>
        </ul>
        
        <h3>Solutions:</h3>
        <ol>
          <li>Check toner or ink levels</li>
          <li>Run printer cleaning cycle</li>
          <li>Replace toner cartridge if low</li>
          <li>Check paper quality and type settings</li>
          <li>Clean printer heads manually if necessary</li>
        </ol>
        
        <h2>Issue 3: Paper Jams</h2>
        <h3>Prevention:</h3>
        <ul>
          <li>Use correct paper size and type</li>
          <li>Don't overfill paper trays</li>
          <li>Keep paper in dry environment</li>
          <li>Fan paper before loading</li>
        </ul>
        
        <h3>Clearing Jams:</h3>
        <ol>
          <li>Turn off printer and unplug power cord</li>
          <li>Open all accessible panels</li>
          <li>Gently remove jammed paper in direction of paper path</li>
          <li>Check for torn pieces of paper</li>
          <li>Close panels and restart printer</li>
        </ol>
        
        <h2>When to Contact IT Support</h2>
        <p>Contact IT Support if:</p>
        <ul>
          <li>Hardware error messages appear</li>
          <li>Printer needs toner replacement</li>
          <li>Network connectivity issues persist</li>
          <li>Multiple users report same problem</li>
          <li>Printer requires maintenance or repair</li>
        </ul>
      `,
      category: 'IT Support',
      tags: ['printer', 'troubleshooting', 'hardware', 'maintenance'],
      views: 892,
      helpful: 76,
      notHelpful: 8,
      difficulty: 'Medium',
      lastUpdated: '2024-01-08',
      estimatedTime: '10 minutes'
    },
    '3': {
      id: '3',
      title: 'Room Temperature Control Instructions',
      content: `
        <h2>Understanding Your Room's Climate Control</h2>
        <p>Learn how to properly adjust temperature and ventilation in patient rooms and common areas.</p>
        
        <h2>Thermostat Operation</h2>
        <h3>Basic Controls:</h3>
        <ul>
          <li><strong>Temperature Display:</strong> Shows current room temperature</li>
          <li><strong>Set Point:</strong> Your desired temperature</li>
          <li><strong>Mode Selector:</strong> Heat, Cool, Auto, or Off</li>
          <li><strong>Fan Control:</strong> Auto, On, or Circulate</li>
        </ul>
        
        <h2>Adjusting Temperature</h2>
        <ol>
          <li>Press the "Menu" button on the thermostat</li>
          <li>Use up/down arrows to select "Temperature"</li>
          <li>Press "Select" to enter temperature adjustment mode</li>
          <li>Use arrows to increase or decrease desired temperature</li>
          <li>Press "Save" to confirm changes</li>
          <li>Wait 15-20 minutes for temperature to stabilize</li>
        </ol>
        
        <h2>Recommended Temperature Settings</h2>
        <ul>
          <li><strong>Patient Rooms:</strong> 70-74°F (21-23°C)</li>
          <li><strong>Operating Rooms:</strong> 68-70°F (20-21°C)</li>
          <li><strong>ICU:</strong> 72-76°F (22-24°C)</li>
          <li><strong>Common Areas:</strong> 70-72°F (21-22°C)</li>
          <li><strong>Storage Areas:</strong> 65-70°F (18-21°C)</li>
        </ul>
        
        <h2>Energy Saving Tips</h2>
        <ul>
          <li>Keep doors and windows closed when HVAC is running</li>
          <li>Use "Auto" fan setting instead of "On"</li>
          <li>Report any unusual temperature fluctuations</li>
          <li>Don't set extreme temperatures (below 65°F or above 78°F)</li>
          <li>Use window coverings to block direct sunlight</li>
        </ul>
        
        <h2>Troubleshooting Common Issues</h2>
        <h3>Room Too Hot or Cold:</h3>
        <ol>
          <li>Check thermostat settings and mode</li>
          <li>Ensure vents are not blocked</li>
          <li>Wait 30 minutes after adjustment</li>
          <li>Check if windows or doors are open</li>
          <li>Contact Facilities if problem persists</li>
        </ol>
        
        <h3>No Air Flow:</h3>
        <ol>
          <li>Check if fan is set to "Auto" or "On"</li>
          <li>Inspect air vents for obstructions</li>
          <li>Listen for unusual noises from vents</li>
          <li>Report to Facilities immediately</li>
        </ol>
        
        <h2>When to Contact Facilities</h2>
        <p>Contact Facilities Management if:</p>
        <ul>
          <li>Temperature cannot be adjusted</li>
          <li>Thermostat display is blank or error messages appear</li>
          <li>Unusual noises from HVAC system</li>
          <li>Air quality concerns (odors, stuffiness)</li>
          <li>Temperature varies more than 3°F from set point</li>
        </ul>
      `,
      category: 'Facilities',
      tags: ['temperature', 'hvac', 'thermostat', 'climate'],
      views: 654,
      helpful: 58,
      notHelpful: 5,
      difficulty: 'Easy',
      lastUpdated: '2024-01-12',
      estimatedTime: '3 minutes'
    },
    '4': {
      id: '4',
      title: 'Medical Equipment Safety Protocols',
      content: `
        <h2>General Safety Guidelines</h2>
        <p>Essential safety protocols for handling and operating medical equipment in hospital settings.</p>
        
        <h2>Before Using Any Medical Equipment</h2>
        <ol>
          <li>Verify you are trained and authorized to use the equipment</li>
          <li>Check equipment for visible damage or wear</li>
          <li>Ensure all safety labels and warnings are visible</li>
          <li>Verify calibration dates are current</li>
          <li>Test basic functions before patient use</li>
        </ol>
        
        <h2>Daily Equipment Checks</h2>
        <h3>Visual Inspection:</h3>
        <ul>
          <li>Power cords and plugs for damage</li>
          <li>Equipment housing for cracks or damage</li>
          <li>Display screens for clarity and function</li>
          <li>Alarms and indicator lights</li>
          <li>Cleanliness and proper disinfection</li>
        </ul>
        
        <h3>Functional Testing:</h3>
        <ul>
          <li>Power on/off cycles</li>
          <li>Alarm systems and alerts</li>
          <li>Basic measurement accuracy</li>
          <li>Battery backup systems</li>
          <li>Emergency stop functions</li>
        </ul>
        
        <h2>Equipment-Specific Protocols</h2>
        
        <h3>Patient Monitors:</h3>
        <ul>
          <li>Verify alarm limits are appropriate for patient</li>
          <li>Check lead connections and electrode placement</li>
          <li>Test alarm volume and visibility</li>
          <li>Ensure backup power is functional</li>
        </ul>
        
        <h3>Infusion Pumps:</h3>
        <ul>
          <li>Check tubing for kinks or air bubbles</li>
          <li>Verify medication and dosage settings</li>
          <li>Test occlusion and air-in-line alarms</li>
          <li>Confirm battery charge level</li>
        </ul>
        
        <h3>Ventilators:</h3>
        <ul>
          <li>Perform pre-use safety checks</li>
          <li>Verify breathing circuit integrity</li>
          <li>Test all alarm systems</li>
          <li>Check oxygen supply connections</li>
        </ul>
        
        <h2>Incident Reporting</h2>
        <p>Immediately report any of the following:</p>
        <ul>
          <li>Equipment malfunction or failure</li>
          <li>Unexpected alarms or error messages</li>
          <li>Physical damage to equipment</li>
          <li>Calibration or accuracy concerns</li>
          <li>Patient safety incidents involving equipment</li>
        </ul>
        
        <h2>Emergency Procedures</h2>
        <h3>Equipment Failure During Patient Care:</h3>
        <ol>
          <li>Ensure immediate patient safety</li>
          <li>Switch to backup equipment if available</li>
          <li>Notify attending physician immediately</li>
          <li>Document incident thoroughly</li>
          <li>Remove failed equipment from service</li>
          <li>Contact Biomedical Engineering</li>
        </ol>
        
        <h2>Maintenance and Cleaning</h2>
        <ul>
          <li>Follow manufacturer's cleaning instructions</li>
          <li>Use only approved disinfectants</li>
          <li>Never immerse electrical components</li>
          <li>Allow complete drying before use</li>
          <li>Schedule regular preventive maintenance</li>
        </ul>
        
        <h2>Training Requirements</h2>
        <p>All staff must:</p>
        <ul>
          <li>Complete equipment-specific training</li>
          <li>Maintain current competency assessments</li>
          <li>Attend annual safety updates</li>
          <li>Report training needs to supervisor</li>
        </ul>
      `,
      category: 'Medical Equipment',
      tags: ['safety', 'protocols', 'medical equipment', 'training'],
      views: 423,
      helpful: 67,
      notHelpful: 3,
      difficulty: 'Hard',
      lastUpdated: '2024-01-05',
      estimatedTime: '15 minutes'
    },
    '5': {
      id: '5',
      title: 'Network Connectivity Issues',
      content: `
        <h2>Diagnosing Network Problems</h2>
        <p>Step-by-step guide to identify and resolve common network connectivity issues.</p>
        
        <h2>Initial Troubleshooting Steps</h2>
        <ol>
          <li>Check physical connections (Ethernet cables, WiFi status)</li>
          <li>Restart your computer or device</li>
          <li>Try accessing different websites or applications</li>
          <li>Check if other devices have connectivity</li>
          <li>Note any error messages or symptoms</li>
        </ol>
        
        <h2>Wired Connection Issues</h2>
        <h3>Check Physical Connections:</h3>
        <ul>
          <li>Ensure Ethernet cable is securely connected</li>
          <li>Look for damaged or bent cables</li>
          <li>Try a different Ethernet port</li>
          <li>Test with a known good cable</li>
        </ul>
        
        <h3>Network Adapter Status:</h3>
        <ol>
          <li>Right-click network icon in system tray</li>
          <li>Select "Open Network & Internet settings"</li>
          <li>Click "Change adapter options"</li>
          <li>Check if Ethernet adapter shows "Connected"</li>
          <li>If disabled, right-click and select "Enable"</li>
        </ol>
        
        <h2>WiFi Connection Problems</h2>
        <h3>Basic WiFi Troubleshooting:</h3>
        <ol>
          <li>Check if WiFi is enabled on your device</li>
          <li>Verify you're connected to correct network</li>
          <li>Try disconnecting and reconnecting</li>
          <li>Check signal strength indicator</li>
          <li>Move closer to access point if signal is weak</li>
        </ol>
        
        <h3>WiFi Password Issues:</h3>
        <ul>
          <li>Verify you have the correct network password</li>
          <li>Check for caps lock or special characters</li>
          <li>Try "forgetting" and reconnecting to network</li>
          <li>Contact IT for current WiFi credentials</li>
        </ul>
        
        <h2>Advanced Troubleshooting</h2>
        
        <h3>IP Configuration:</h3>
        <ol>
          <li>Open Command Prompt as administrator</li>
          <li>Type "ipconfig /all" and press Enter</li>
          <li>Check if you have a valid IP address</li>
          <li>If IP starts with 169.254, try "ipconfig /renew"</li>
        </ol>
        
        <h3>DNS Issues:</h3>
        <ol>
          <li>Try accessing websites by IP address</li>
          <li>Flush DNS cache: "ipconfig /flushdns"</li>
          <li>Try different DNS servers (8.8.8.8, 8.8.4.4)</li>
          <li>Restart DNS client service</li>
        </ol>
        
        <h2>Testing Connectivity</h2>
        <h3>Ping Test:</h3>
        <ol>
          <li>Open Command Prompt</li>
          <li>Type "ping google.com" and press Enter</li>
          <li>Check for successful replies</li>
          <li>If timeouts occur, try pinging gateway</li>
        </ol>
        
        <h3>Traceroute:</h3>
        <ol>
          <li>Type "tracert google.com" in Command Prompt</li>
          <li>Identify where connection fails</li>
          <li>Report findings to IT Support</li>
        </ol>
        
        <h2>Common Error Messages</h2>
        <ul>
          <li><strong>"No Internet Access":</strong> Check DNS settings and gateway</li>
          <li><strong>"Limited Connectivity":</strong> IP configuration issue</li>
          <li><strong>"Network Cable Unplugged":</strong> Physical connection problem</li>
          <li><strong>"Cannot Connect to Network":</strong> Authentication or signal issue</li>
        </ul>
        
        <h2>When to Contact IT Support</h2>
        <p>Contact IT immediately if:</p>
        <ul>
          <li>Multiple users report connectivity issues</li>
          <li>Critical systems are affected</li>
          <li>Basic troubleshooting doesn't resolve issue</li>
          <li>Hardware replacement may be needed</li>
          <li>Security concerns arise</li>
        </ul>
      `,
      category: 'IT Support',
      tags: ['network', 'connectivity', 'internet', 'troubleshooting'],
      views: 789,
      helpful: 82,
      notHelpful: 7,
      difficulty: 'Medium',
      lastUpdated: '2024-01-09',
      estimatedTime: '12 minutes'
    },
    '6': {
      id: '6',
      title: 'Emergency Procedures for Equipment Failure',
      content: `
        <h2>Immediate Response Protocol</h2>
        <p>Critical steps to take when medical equipment fails during patient care.</p>
        
        <h2>Priority 1: Patient Safety</h2>
        <ol>
          <li><strong>Assess patient condition immediately</strong></li>
          <li>Switch to manual procedures if possible</li>
          <li>Call for backup equipment or assistance</li>
          <li>Notify attending physician</li>
          <li>Document all actions taken</li>
        </ol>
        
        <h2>Equipment Failure Response by Type</h2>
        
        <h3>Life Support Equipment (Ventilators, Monitors):</h3>
        <ol>
          <li>Immediately switch to backup equipment</li>
          <li>Begin manual ventilation if necessary</li>
          <li>Call Code Blue if patient condition deteriorates</li>
          <li>Contact Biomedical Engineering STAT</li>
          <li>Do not attempt repairs</li>
        </ol>
        
        <h3>Infusion Pumps:</h3>
        <ol>
          <li>Stop infusion immediately</li>
          <li>Check patient for adverse reactions</li>
          <li>Switch to gravity drip or backup pump</li>
          <li>Recalculate drip rates manually</li>
          <li>Monitor patient closely</li>
        </ol>
        
        <h3>Diagnostic Equipment:</h3>
        <ol>
          <li>Stop procedure if patient safety at risk</li>
          <li>Use alternative diagnostic methods</li>
          <li>Reschedule non-urgent procedures</li>
          <li>Document equipment failure</li>
          <li>Tag equipment as "Out of Service"</li>
        </ol>
        
        <h2>Communication Protocol</h2>
        
        <h3>Immediate Notifications (within 5 minutes):</h3>
        <ul>
          <li>Charge Nurse or Supervisor</li>
          <li>Attending Physician</li>
          <li>Biomedical Engineering (if life support)</li>
          <li>Risk Management (if patient impact)</li>
        </ul>
        
        <h3>Follow-up Notifications (within 30 minutes):</h3>
        <ul>
          <li>Department Manager</li>
          <li>Quality Assurance</li>
          <li>Equipment Manufacturer (if under warranty)</li>
          <li>Administration (if significant impact)</li>
        </ul>
        
        <h2>Documentation Requirements</h2>
        <p>Document the following immediately:</p>
        <ul>
          <li>Time and date of equipment failure</li>
          <li>Equipment model and serial number</li>
          <li>Circumstances leading to failure</li>
          <li>Patient impact and condition</li>
          <li>Actions taken and by whom</li>
          <li>Alternative measures implemented</li>
        </ul>
        
        <h2>Equipment Isolation</h2>
        <ol>
          <li>Immediately remove from service</li>
          <li>Attach "DO NOT USE" tag</li>
          <li>Unplug from power source</li>
          <li>Secure in designated area</li>
          <li>Preserve for investigation</li>
        </ol>
        
        <h2>Backup Equipment Locations</h2>
        <h3>Emergency Equipment Storage:</h3>
        <ul>
          <li><strong>ICU:</strong> Equipment room 3A</li>
          <li><strong>Emergency Department:</strong> Supply closet B</li>
          <li><strong>Operating Rooms:</strong> Central supply</li>
          <li><strong>Medical Floors:</strong> Nursing station storage</li>
        </ul>
        
        <h2>Post-Incident Procedures</h2>
        <ol>
          <li>Complete incident report within 24 hours</li>
          <li>Participate in root cause analysis</li>
          <li>Attend debriefing session if required</li>
          <li>Review and update protocols as needed</li>
          <li>Provide staff education if indicated</li>
        </ol>
        
        <h2>Prevention Strategies</h2>
        <ul>
          <li>Perform daily equipment checks</li>
          <li>Follow preventive maintenance schedules</li>
          <li>Report minor issues before they become major</li>
          <li>Maintain backup equipment readiness</li>
          <li>Stay current with equipment training</li>
        </ul>
        
        <h2>Emergency Contact Numbers</h2>
        <ul>
          <li><strong>Biomedical Engineering:</strong> Extension 2400</li>
          <li><strong>IT Support:</strong> Extension 2200</li>
          <li><strong>Facilities:</strong> Extension 2300</li>
          <li><strong>Risk Management:</strong> Extension 2500</li>
          <li><strong>Administration:</strong> Extension 2100</li>
        </ul>
      `,
      category: 'Medical Equipment',
      tags: ['emergency', 'equipment failure', 'patient safety', 'protocols'],
      views: 567,
      helpful: 94,
      notHelpful: 2,
      difficulty: 'Hard',
      lastUpdated: '2024-01-07',
      estimatedTime: '8 minutes'
    },
    '7': {
      id: '7',
      title: 'Security Badge and Access Issues',
      content: `
        <h2>Access Control System Overview</h2>
        <p>Understanding and troubleshooting security badge and door access problems.</p>
        
        <h2>Common Access Issues</h2>
        
        <h3>Badge Not Working:</h3>
        <ul>
          <li>Badge damaged or demagnetized</li>
          <li>Access permissions expired or changed</li>
          <li>Card reader malfunction</li>
          <li>Badge not properly programmed</li>
        </ul>
        
        <h3>Door Won't Open:</h3>
        <ul>
          <li>Insufficient access level for area</li>
          <li>Time-based restrictions in effect</li>
          <li>Door hardware malfunction</li>
          <li>Emergency lockdown active</li>
        </ul>
        
        <h2>Troubleshooting Steps</h2>
        
        <h3>Badge Issues:</h3>
        <ol>
          <li>Clean badge with soft cloth</li>
          <li>Try badge on different card reader</li>
          <li>Check badge for visible damage</li>
          <li>Verify badge hasn't expired</li>
          <li>Test with colleague's badge (if appropriate)</li>
        </ol>
        
        <h3>Card Reader Problems:</h3>
        <ol>
          <li>Check for LED indicator lights</li>
          <li>Listen for beep or click sounds</li>
          <li>Try holding badge closer to reader</li>
          <li>Wait for green light before removing badge</li>
          <li>Report reader malfunction to Security</li>
        </ol>
        
        <h2>Access Level Guidelines</h2>
        
        <h3>General Staff Access:</h3>
        <ul>
          <li>Main entrances and exits</li>
          <li>Assigned department areas</li>
          <li>Common areas (cafeteria, restrooms)</li>
          <li>Parking garage</li>
        </ul>
        
        <h3>Restricted Areas:</h3>
        <ul>
          <li>Pharmacy and medication storage</li>
          <li>Operating rooms</li>
          <li>ICU and critical care units</li>
          <li>Administrative offices</li>
          <li>IT server rooms</li>
        </ul>
        
        <h2>Time-Based Restrictions</h2>
        <p>Some areas have time-based access controls:</p>
        <ul>
          <li><strong>Administrative Areas:</strong> 6:00 AM - 8:00 PM</li>
          <li><strong>Non-Clinical Areas:</strong> 7:00 AM - 6:00 PM</li>
          <li><strong>Parking Garage:</strong> 24/7 for authorized personnel</li>
          <li><strong>Emergency Exits:</strong> Always accessible from inside</li>
        </ul>
        
        <h2>Lost or Stolen Badge Procedure</h2>
        <ol>
          <li>Report loss immediately to Security</li>
          <li>Complete lost badge report form</li>
          <li>Provide identification for verification</li>
          <li>Pay replacement fee if required</li>
          <li>Wait for new badge programming</li>
          <li>Test new badge before leaving Security office</li>
        </ol>
        
        <h2>Temporary Access Solutions</h2>
        
        <h3>Emergency Access:</h3>
        <ul>
          <li>Contact Security for escort</li>
          <li>Use emergency phone at restricted doors</li>
          <li>Request temporary access code</li>
          <li>Have supervisor vouch for access</li>
        </ul>
        
        <h3>Visitor Access:</h3>
        <ul>
          <li>All visitors must check in at main desk</li>
          <li>Temporary badges issued for authorized visitors</li>
          <li>Escort required for restricted areas</li>
          <li>Return badge upon departure</li>
        </ul>
        
        <h2>Badge Care and Maintenance</h2>
        <ul>
          <li>Keep badge in protective holder</li>
          <li>Avoid bending or scratching</li>
          <li>Don't expose to strong magnets</li>
          <li>Clean regularly with soft cloth</li>
          <li>Report damage immediately</li>
        </ul>
        
        <h2>Security Protocols</h2>
        
        <h3>Tailgating Prevention:</h3>
        <ul>
          <li>Never allow others to follow you through doors</li>
          <li>Ensure door closes completely behind you</li>
          <li>Challenge unknown individuals in restricted areas</li>
          <li>Report suspicious activity to Security</li>
        </ul>
        
        <h3>Badge Sharing:</h3>
        <ul>
          <li>Never share your access badge</li>
          <li>Don't lend badge to colleagues</li>
          <li>Report if someone asks to borrow badge</li>
          <li>Each person must use their own credentials</li>
        </ul>
        
        <h2>Emergency Procedures</h2>
        <p>During emergencies:</p>
        <ul>
          <li>All doors unlock automatically during fire alarm</li>
          <li>Emergency exits always accessible from inside</li>
          <li>Security can override access remotely</li>
          <li>Follow evacuation procedures regardless of access</li>
        </ul>
        
        <h2>Contact Information</h2>
        <ul>
          <li><strong>Security Office:</strong> Extension 2600</li>
          <li><strong>Badge Services:</strong> Extension 2650</li>
          <li><strong>Emergency:</strong> Extension 911</li>
          <li><strong>IT Support:</strong> Extension 2200 (reader issues)</li>
        </ul>
      `,
      category: 'Security',
      tags: ['security', 'access', 'badge', 'doors'],
      views: 445,
      helpful: 71,
      notHelpful: 6,
      difficulty: 'Easy',
      lastUpdated: '2024-01-11',
      estimatedTime: '6 minutes'
    },
    '8': {
      id: '8',
      title: 'Software Installation and Updates',
      content: `
        <h2>Software Management Guidelines</h2>
        <p>Procedures for installing, updating, and managing software on hospital computers.</p>
        
        <h2>Important Security Notice</h2>
        <div style="background-color: #fef2f2; border: 1px solid #fecaca; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <p><strong>⚠️ Security Policy:</strong> Only IT-approved software may be installed on hospital computers. Unauthorized software installation is prohibited and may result in disciplinary action.</p>
        </div>
        
        <h2>Approved Software Installation</h2>
        
        <h3>Self-Service Software Portal:</h3>
        <ol>
          <li>Open web browser and navigate to Software Portal</li>
          <li>Log in with your hospital credentials</li>
          <li>Browse available software categories</li>
          <li>Click "Install" for desired applications</li>
          <li>Wait for automatic installation to complete</li>
        </ol>
        
        <h3>Available Software Categories:</h3>
        <ul>
          <li><strong>Medical Applications:</strong> EMR, PACS, clinical tools</li>
          <li><strong>Office Software:</strong> Microsoft Office, PDF readers</li>
          <li><strong>Communication:</strong> Email clients, messaging apps</li>
          <li><strong>Utilities:</strong> Antivirus, system tools</li>
        </ul>
        
        <h2>Automatic Updates</h2>
        
        <h3>Windows Updates:</h3>
        <ul>
          <li>Managed automatically by IT department</li>
          <li>Critical security updates installed immediately</li>
          <li>Feature updates scheduled during maintenance windows</li>
          <li>Restart notifications will appear when required</li>
        </ul>
        
        <h3>Application Updates:</h3>
        <ul>
          <li>Most applications update automatically</li>
          <li>Some may require user confirmation</li>
          <li>Critical medical software updates are centrally managed</li>
          <li>Report any update failures to IT Support</li>
        </ul>
        
        <h2>Requesting New Software</h2>
        
        <h3>Business Justification Required:</h3>
        <ol>
          <li>Complete Software Request Form</li>
          <li>Provide business justification</li>
          <li>Include cost and licensing information</li>
          <li>Get supervisor approval</li>
          <li>Submit to IT for security review</li>
        </ol>
        
        <h3>Evaluation Process:</h3>
        <ul>
          <li>Security assessment (2-3 business days)</li>
          <li>Compatibility testing</li>
          <li>License procurement</li>
          <li>Deployment planning</li>
          <li>User training if required</li>
        </ul>
        
        <h2>Prohibited Software</h2>
        <p>The following types of software are strictly prohibited:</p>
        <ul>
          <li>Peer-to-peer file sharing applications</li>
          <li>Personal cloud storage services</li>
          <li>Gaming software and applications</li>
          <li>Cryptocurrency mining software</li>
          <li>Unauthorized remote access tools</li>
          <li>Software from untrusted sources</li>
        </ul>
        
        <h2>Troubleshooting Installation Issues</h2>
        
        <h3>Common Problems:</h3>
        <ul>
          <li><strong>Insufficient privileges:</strong> Contact IT for admin rights</li>
          <li><strong>Compatibility issues:</strong> Check system requirements</li>
          <li><strong>Disk space:</strong> Free up storage space</li>
          <li><strong>Network issues:</strong> Check internet connectivity</li>
        </ul>
        
        <h3>Error Messages:</h3>
        <ul>
          <li><strong>"Access Denied":</strong> Administrative privileges required</li>
          <li><strong>"Insufficient Disk Space":</strong> Clean up temporary files</li>
          <li><strong>"Installation Failed":</strong> Check antivirus settings</li>
          <li><strong>"Network Error":</strong> Verify internet connection</li>
        </ul>
        
        <h2>Software Licensing Compliance</h2>
        
        <h3>License Management:</h3>
        <ul>
          <li>All software must be properly licensed</li>
          <li>Personal licenses cannot be used on hospital computers</li>
          <li>Report any license expiration notices</li>
          <li>Don't share license keys or activation codes</li>
        </ul>
        
        <h3>Audit Compliance:</h3>
        <ul>
          <li>Regular software audits are conducted</li>
          <li>Unauthorized software will be removed</li>
          <li>License violations may result in legal action</li>
          <li>Maintain records of all software installations</li>
        </ul>
        
        <h2>Mobile Device Management</h2>
        
        <h3>Hospital-Owned Devices:</h3>
        <ul>
          <li>Apps installed through enterprise app store</li>
          <li>Automatic security updates</li>
          <li>Remote wipe capability for lost devices</li>
          <li>Compliance monitoring</li>
        </ul>
        
        <h3>BYOD (Bring Your Own Device):</h3>
        <ul>
          <li>Must be enrolled in MDM system</li>
          <li>Security policies enforced</li>
          <li>Limited access to hospital resources</li>
          <li>Regular security scans required</li>
        </ul>
        
        <h2>Best Practices</h2>
        <ul>
          <li>Keep all software up to date</li>
          <li>Only download from trusted sources</li>
          <li>Read license agreements carefully</li>
          <li>Report suspicious software behavior</li>
          <li>Use strong passwords for software accounts</li>
          <li>Log out of applications when not in use</li>
        </ul>
        
        <h2>Getting Help</h2>
        <p>For software-related assistance:</p>
        <ul>
          <li><strong>Software Portal Issues:</strong> Extension 2200</li>
          <li><strong>License Questions:</strong> Extension 2250</li>
          <li><strong>Installation Problems:</strong> Submit IT ticket</li>
          <li><strong>Security Concerns:</strong> Extension 2280</li>
        </ul>
      `,
      category: 'IT Support',
      tags: ['software', 'installation', 'updates', 'security'],
      views: 678,
      helpful: 85,
      notHelpful: 9,
      difficulty: 'Medium',
      lastUpdated: '2024-01-06',
      estimatedTime: '10 minutes'
    }
  };

  const article = articles[productId];

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50">
        <StaffHeader />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <i className="ri-file-text-line text-6xl text-gray-300 mb-4"></i>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Article Not Found</h1>
            <p className="text-gray-600 mb-6">The article you're looking for doesn't exist.</p>
            <Link
              href="/helpdesk/knowledge-base"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to Knowledge Base
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleHelpfulClick = (helpful: boolean) => {
    setIsHelpful(helpful);
    if (!helpful) {
      setShowFeedbackForm(true);
    }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${article.title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
            h1 { color: #1f2937; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
            h2 { color: #374151; margin-top: 30px; }
            h3 { color: #4b5563; margin-top: 20px; }
            ul, ol { margin: 10px 0; padding-left: 30px; }
            li { margin: 5px 0; }
            p { margin: 10px 0; }
            .header-info { background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .tags { margin: 20px 0; }
            .tag { background: #e5e7eb; padding: 4px 8px; border-radius: 4px; margin-right: 8px; font-size: 12px; }
            @media print { body { margin: 20px; } .no-print { display: none; } }
          </style>
        </head>
        <body>
          <h1>${article.title}</h1>
          <div class="header-info">
            <p><strong>Category:</strong> ${article.category}</p>
            <p><strong>Difficulty:</strong> ${article.difficulty}</p>
            <p><strong>Estimated Time:</strong> ${article.estimatedTime}</p>
            <p><strong>Last Updated:</strong> ${new Date(article.lastUpdated).toLocaleDateString()}</p>
          </div>
          <div class="tags">
            <strong>Tags:</strong> ${article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
          </div>
          ${article.content}
          <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280;">
            <p>Printed from Hospital Knowledge Base - ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: 'Check out this helpful article from our knowledge base',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Article link copied to clipboard!');
      });
    }
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // In a real app, this would save to user preferences or local storage
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'IT Support':
        return 'bg-blue-100 text-blue-800';
      case 'Facilities':
        return 'bg-green-100 text-green-800';
      case 'Medical Equipment':
        return 'bg-red-100 text-red-800';
      case 'Security':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <StaffHeader />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/helpdesk" className="hover:text-blue-600">Helpdesk</Link>
          <i className="ri-arrow-right-s-line"></i>
          <Link href="/helpdesk/knowledge-base" className="hover:text-blue-600">Knowledge Base</Link>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-gray-900">{article.title}</span>
        </nav>

        {/* Article Header */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(article.difficulty)}`}>
                  {article.difficulty}
                </span>
                <div className="flex items-center">
                  <i className="ri-time-line mr-1"></i>
                  {article.estimatedTime}
                </div>
                <div className="flex items-center">
                  <i className="ri-eye-line mr-1"></i>
                  {article.views.toLocaleString()} views
                </div>
                <div className="flex items-center">
                  <i className="ri-calendar-line mr-1"></i>
                  Updated {new Date(article.lastUpdated).toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="flex space-x-2 ml-6">
              <button 
                onClick={handlePrint}
                className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg cursor-pointer"
                title="Print Article"
              >
                <i className="ri-printer-line w-5 h-5"></i>
              </button>
              <button 
                onClick={handleShare}
                className="p-2 text-gray-400 hover:text-gray-600 border border-gray-300 rounded-lg cursor-pointer"
                title="Share Article"
              >
                <i className="ri-share-line w-5 h-5"></i>
              </button>
              <button 
                onClick={handleBookmark}
                className={`p-2 border border-gray-300 rounded-lg cursor-pointer ${isBookmarked ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-gray-600'}`}
                title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Article'}
              >
                <i className={`w-5 h-5 ${isBookmarked ? 'ri-bookmark-fill' : 'ri-bookmark-line'}`}></i>
              </button>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
            style={{
              lineHeight: '1.7',
              fontSize: '16px'
            }}
          />
        </div>

        {/* Feedback Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Was this article helpful?</h3>
          
          {isHelpful === null ? (
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleHelpfulClick(true)}
                className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-thumb-up-line mr-2"></i>
                Yes, helpful
              </button>
              <button
                onClick={() => handleHelpfulClick(false)}
                className="flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-thumb-down-line mr-2"></i>
                No, not helpful
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className={`flex items-center p-4 rounded-lg ${isHelpful ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                <i className={`${isHelpful ? 'ri-check-line' : 'ri-close-line'} mr-2`}></i>
                <span>
                  {isHelpful 
                    ? 'Thank you for your feedback! We\'re glad this article was helpful.'
                    : 'Thank you for your feedback. We\'ll work to improve this article.'
                  }
                </span>
              </div>
              
              {showFeedbackForm && (
                <div className="border-t pt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How can we improve this article? (Optional)
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Tell us what information was missing or unclear..."
                    maxLength={500}
                  />
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">{feedback.length}/500 characters</span>
                    <button
                      onClick={() => {
                        setShowFeedbackForm(false);
                        setFeedback('');
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium cursor-pointer whitespace-nowrap"
                    >
                      Submit Feedback
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Article Stats */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 text-sm text-gray-600">
            <div className="flex items-center space-x-6">
              <span className="flex items-center">
                <i className="ri-thumb-up-line mr-1 text-green-600"></i>
                {article.helpful} helpful
              </span>
              <span className="flex items-center">
                <i className="ri-thumb-down-line mr-1 text-red-600"></i>
                {article.notHelpful} not helpful
              </span>
            </div>
            <span>{article.views.toLocaleString()} views</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Still need help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/helpdesk"
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-ticket-line w-5 h-5 text-blue-600"></i>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Create Support Ticket</h4>
                <p className="text-sm text-gray-600">Get personalized help from our support team</p>
              </div>
            </Link>
            <a
              href="tel:2200"
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <i className="ri-phone-line w-5 h-5 text-green-600"></i>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Call IT Support</h4>
                <p className="text-sm text-gray-600">Extension 2200 for immediate assistance</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

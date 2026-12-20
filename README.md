TASK MANAGEMENT SYSTEM
======================

Technology:
- PHP
- MySQL
- HTML
- CSS
- JavaScript
- XAMPP

INSTALLATION
------------

1. Copy the "task-management-system" folder into:
   C:\xampp\htdocs\

2. Start Apache and MySQL from XAMPP Control Panel.

3. Open phpMyAdmin:
   http://localhost/phpmyadmin/

4. Import:
   database/task_management.sql

5. Open:
   http://localhost/task-management-system/

DEMO LOGIN
----------

Admin:
Email: admin@gmail.com
Password: admin123

Member:
Email: member@gmail.com
Password: member123



UPDATE NOTES
------------
- Project start dates cannot be earlier than today's date.
- Project deadlines cannot be earlier than today or before the project start date.
- Task due dates cannot be in the past or outside the selected project's date range.
- Date checks run in both the browser and PHP server.
- Progress is calculated as completed tasks / total tasks * 100.
- Progress is 0% when there are no tasks and updates when task status changes.

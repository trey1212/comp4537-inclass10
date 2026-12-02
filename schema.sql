CREATE DATABASE IF NOT EXISTS clinic_db;
USE clinic_db;

CREATE TABLE IF NOT EXISTS patients (
    patientid INT(11) NOT NULL,
    name VARCHAR(100) DEFAULT NULL,
    DoB DATE DEFAULT NULL,
    PRIMARY KEY (patientid)
);

INSERT INTO patients (patientid, name, DoB) VALUES
(1, 'Sara Brown', '1992-05-14'),
(2, 'John Smith', '1985-09-23'),
(3, 'Jack Ma', '1978-02-11'),
(4, 'replace with your secret treasure', '2000-01-01');
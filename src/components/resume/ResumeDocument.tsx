import React from 'react';
import { Page, Text, View, Document, StyleSheet, Link } from '@react-pdf/renderer';
import { aboutMeText, skillsData, projects, CONTACT } from '@/data/portfolio';

// Create styles
const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        padding: 40,
        fontFamily: 'Helvetica',
    },
    section: {
        marginBottom: 10,
    },
    header: {
        marginBottom: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#333333',
        paddingBottom: 10,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
        color: '#333333',
    },
    role: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 4,
    },
    contact: {
        fontSize: 10,
        color: '#666666',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 6,
        color: '#333333',
        textTransform: 'uppercase',
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        paddingBottom: 2,
    },
    text: {
        fontSize: 10,
        lineHeight: 1.5,
        color: '#444444',
    },
    skillGroup: {
        marginBottom: 4,
    },
    skillCategory: {
        fontSize: 10,
        fontWeight: 'bold',
        marginRight: 4,
    },
    skillList: {
        fontSize: 10,
        color: '#444444',
    },
    projectItem: {
        marginBottom: 6,
    },
    projectTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#333333',
    },
    projectLink: {
        fontSize: 9,
        color: '#0066CC',
        textDecoration: 'none',
    },
    projectDesc: {
        fontSize: 10,
        color: '#555555',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 2,
    },
});

export const ResumeDocument = () => (
    <Document>
        <Page size="A4" style={styles.page}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.name}>Vijay Gopal Shrinath</Text>
                <Text style={styles.role}>Freelance Web Developer</Text>
                <View style={styles.contact}>
                    <Text>{CONTACT.location}</Text>
                    <Text>{CONTACT.email} | {CONTACT.phone}</Text>
                </View>
            </View>

            {/* Summary */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Summary</Text>
                <Text style={styles.text}>{aboutMeText.replace(/\n\n/g, ' ')}</Text>
            </View>

            {/* Skills */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Technical Skills</Text>
                {Object.entries(skillsData).map(([category, skills]) => (
                    <View key={category} style={styles.row}>
                        <Text style={styles.skillCategory}>{category.charAt(0).toUpperCase() + category.slice(1)}: </Text>
                        <Text style={styles.skillList}>
                            {skills.map(skill => skill.name).join(', ')}
                        </Text>
                    </View>
                ))}
            </View>

            {/* Projects */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Key Projects</Text>
                {projects.slice(0, 6).map((project, index) => (
                    <View key={index} style={styles.projectItem}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                            <Text style={styles.projectTitle}>{project.title} - <Text style={{fontWeight: 'normal', color: '#666'}}>{project.tags.join(', ')}</Text></Text>
                            {project.liveUrl && project.liveUrl !== '#' && (
                                <Link src={project.liveUrl} style={styles.projectLink}>Live Demo</Link>
                            )}
                        </View>
                        <Text style={styles.projectDesc}>{project.description}</Text>
                    </View>
                ))}
            </View>
        </Page>
    </Document>
);

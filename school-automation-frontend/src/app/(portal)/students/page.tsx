'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { AlertCircle, Camera, Search, User, UserPlus, Users } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { PassportUploader } from '@/components/portal/PassportUploader';
import { studentService } from '@/services/studentService';
import { StudentProfile } from '@/types/schema';

export default function StudentsDirectoryPage() {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [photoTarget, setPhotoTarget] = useState<StudentProfile | null>(null);
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    studentService
      .listStudents()
      .then((data) => {
        if (!active) return;
        setStudents(data);
        setSelectedStudent(data[0] || null);
      })
      .catch(() => {
        if (active) setLoadError('Student records could not be loaded. Check your connection and try again.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const classOptions = useMemo(
    () => [...new Set(students.map((student) => student.class_name).filter(Boolean))].sort(),
    [students]
  );
  const filteredStudents = students.filter((student) => {
    const query = search.trim().toLowerCase();
    const name = student.full_name || `${student.first_name} ${student.last_name}`;
    return (
      (!query || name.toLowerCase().includes(query) || student.admission_number.toLowerCase().includes(query)) &&
      (classFilter === 'all' || student.class_name === classFilter) &&
      (statusFilter === 'all' || student.status.toUpperCase() === statusFilter)
    );
  });
  const activeCount = students.filter((student) => student.status.toUpperCase() === 'ACTIVE').length;

  const handleEnrollStudent = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    setFormError(null);
    try {
      const created = await studentService.createStudent({
        admission_number: admissionNumber.trim(),
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        parent_phone: parentPhone.trim() || undefined,
        parent_email: parentEmail.trim() || undefined,
      });
      setStudents((current) => [created, ...current]);
      setSelectedStudent(created);
      setIsEnrollOpen(false);
      setAdmissionNumber('');
      setFirstName('');
      setLastName('');
      setParentPhone('');
      setParentEmail('');
    } catch (error: unknown) {
      const responseError = error as { response?: { data?: { detail?: string } } };
      setFormError(responseError.response?.data?.detail || 'Unable to enroll this student. Check the details and try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStudentUpdated = (updated: StudentProfile) => {
    setStudents((current) => current.map((student) => (student.id === updated.id ? updated : student)));
    setSelectedStudent((current) => (current?.id === updated.id ? updated : current));
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">School records</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Student Directory</h2>
          <p className="mt-1 text-xs text-slate-500">Manage enrolled students and report-card passport photos.</p>
        </div>
        <Button size="sm" onClick={() => { setFormError(null); setIsEnrollOpen(true); }}>
          <UserPlus className="h-4 w-4" /> Enroll student
        </Button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Total students</p>
          <p className="mt-2 text-2xl font-bold">{isLoading ? '…' : students.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Active records</p>
          <p className="mt-2 text-2xl font-bold">{isLoading ? '…' : activeCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Classes represented</p>
          <p className="mt-2 text-2xl font-bold">{isLoading ? '…' : classOptions.length}</p>
        </div>
      </section>

      {loadError && (
        <div role="alert" className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" /> {loadError}
        </div>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-3">
        <Card className="overflow-hidden xl:col-span-2">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
            <label className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                placeholder="Search name or admission number"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </label>
            <select aria-label="Filter by class" value={classFilter} onChange={(event) => setClassFilter(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-primary">
              <option value="all">All classes</option>
              {classOptions.map((className) => <option key={className} value={className}>{className}</option>)}
            </select>
            <select aria-label="Filter by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-primary">
              <option value="all">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="GRADUATED">Graduated</option>
              <option value="WITHDRAWN">Withdrawn</option>
            </select>
          </div>

          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <span className="text-xs font-bold text-slate-800">Directory records</span>
            <span className="text-[11px] text-slate-500">{filteredStudents.length} shown</span>
          </div>

          {isLoading ? (
            <div className="p-10 text-center text-xs text-slate-500">Loading student records…</div>
          ) : filteredStudents.length === 0 ? (
            <div className="p-10 text-center">
              <Users className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-3 text-sm font-bold text-slate-800">{loadError ? 'Directory unavailable' : 'No students found'}</p>
              <p className="mt-1 text-xs text-slate-500">{loadError ? 'Retry after checking your connection.' : 'Adjust the filters or enroll a student to get started.'}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[690px] text-left text-xs">
                <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Admission no.</th>
                    <th className="px-4 py-3 font-semibold">Class</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 text-right font-semibold">Passport</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((student) => {
                    const selected = student.id === selectedStudent?.id;
                    return (
                      <tr
                        key={student.id}
                        onClick={() => setSelectedStudent(student)}
                        className={`cursor-pointer transition ${selected ? 'bg-primarySubtle/50' : 'hover:bg-slate-50'}`}
                      >
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-2.5">
                            {student.photo_url ? (
                              <Image src={student.photo_url} alt="" width={34} height={34} className="h-9 w-9 rounded-lg border border-slate-200 object-cover" unoptimized />
                            ) : (
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><User className="h-4 w-4" /></span>
                            )}
                            <span className="font-bold text-slate-800">{student.full_name || `${student.first_name} ${student.last_name}`}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-slate-600">{student.admission_number}</td>
                        <td className="px-4 py-3 text-slate-600">{student.class_name || 'Unassigned'}</td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${student.status.toUpperCase() === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button variant="outline" size="sm" onClick={(event) => { event.stopPropagation(); setPhotoTarget(student); }}>
                            <Camera className="h-3.5 w-3.5" /> Photo
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <aside className="rounded-xl border border-slate-200 bg-white p-5">
          {selectedStudent ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-primary">Student profile</p>
                  <h3 className="mt-1 text-base font-bold">{selectedStudent.full_name || `${selectedStudent.first_name} ${selectedStudent.last_name}`}</h3>
                </div>
                {selectedStudent.photo_url ? (
                  <Image src={selectedStudent.photo_url} alt="" width={52} height={52} className="h-13 w-13 rounded-xl border border-slate-200 object-cover" unoptimized />
                ) : (
                  <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><User className="h-5 w-5" /></span>
                )}
              </div>
              <div className="mt-5 space-y-3 text-xs">
                <div className="flex justify-between gap-3 border-b border-slate-100 pb-2"><span className="text-slate-500">Admission number</span><span className="font-mono font-semibold text-slate-800">{selectedStudent.admission_number}</span></div>
                <div className="flex justify-between gap-3 border-b border-slate-100 pb-2"><span className="text-slate-500">Class</span><span className="font-semibold text-slate-800">{selectedStudent.class_name || 'Unassigned'}</span></div>
                <div className="flex justify-between gap-3 border-b border-slate-100 pb-2"><span className="text-slate-500">Parent phone</span><span className="font-semibold text-slate-800">{selectedStudent.parent_phone || '—'}</span></div>
                <div className="flex justify-between gap-3"><span className="text-slate-500">Parent email</span><span className="max-w-[58%] break-all text-right font-semibold text-slate-800">{selectedStudent.parent_email || '—'}</span></div>
              </div>
              <Button variant="outline" size="sm" className="mt-5 w-full" onClick={() => setPhotoTarget(selectedStudent)}>
                <Camera className="h-3.5 w-3.5" /> Update passport photo
              </Button>
            </>
          ) : (
            <div className="py-8 text-center">
              <User className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-3 text-sm font-bold">Select a student</p>
              <p className="mt-1 text-xs text-slate-500">Choose a directory row to see profile details.</p>
            </div>
          )}
        </aside>
      </div>

      <PassportUploader
        student={photoTarget}
        onClose={() => setPhotoTarget(null)}
        onUploaded={handleStudentUpdated}
      />

      <Modal isOpen={isEnrollOpen} onClose={() => setIsEnrollOpen(false)} title="Enroll a student">
        <form onSubmit={handleEnrollStudent} className="space-y-4 text-xs font-medium text-slate-700">
          {formError && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-rose-700">{formError}</p>}
          <label className="block">Admission number
            <input required value={admissionNumber} onChange={(event) => setAdmissionNumber(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-mono outline-none focus:border-primary" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">First name
              <input required value={firstName} onChange={(event) => setFirstName(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-primary" />
            </label>
            <label className="block">Last name
              <input required value={lastName} onChange={(event) => setLastName(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-primary" />
            </label>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">Parent phone
              <input type="tel" value={parentPhone} onChange={(event) => setParentPhone(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-primary" />
            </label>
            <label className="block">Parent email
              <input type="email" value={parentEmail} onChange={(event) => setParentEmail(event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-primary" />
            </label>
          </div>
          <Button type="submit" className="w-full" isLoading={isSaving}>Save student record</Button>
        </form>
      </Modal>
    </div>
  );
}

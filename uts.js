class Karyawan {
    constructor(nama, cuti) {
        this.nama = nama;
        this.cuti = cuti;
    }
}

class CutiTahunan extends Karyawan {
    mengajukanCuti(jumlahCuti) {
        if (this.cuti >= jumlahCuti) {
            this.cuti -= jumlahCuti;
            console.log(`Max kuota 12 hari cuti, sisa cuti anda ${this.cuti} hari`);
        } else {
            console.log(`Maaf cuti anda tidak cukup`);
        }
    }
}

class CutiSakit extends Karyawan {
    mengajukanCuti(jumlahCuti) {
        if (this.cuti >= jumlahCuti) {
            this.cuti -= jumlahCuti;
            console.log(`Max kuota 2 hari cuti sakit, sisa cuti anda ${this.cuti} hari`);
        } else {
            console.log(`Maaf cuti anda tidak cukup`);
        }
    }
}

class CutiMelahirkan extends Karyawan {
    mengajukanCuti(jumlahCuti) {
        if (this.cuti >= jumlahCuti) {
            this.cuti -= jumlahCuti;
            console.log(`Max kuota 90 hari cuti melahirkan, sisa cuti anda ${this.cuti} hari`);
        } else {
            console.log(`Maaf cuti anda tidak cukup`);
        }
    }
}

const tahunan = new CutiTahunan("Lola", 12);
tahunan.mengajukanCuti(5);

const sakit = new CutiSakit("Putri", 2);
sakit.mengajukanCuti(1);

const melahirkan = new CutiMelahirkan("Pia", 90);
melahirkan.mengajukanCuti(30);
